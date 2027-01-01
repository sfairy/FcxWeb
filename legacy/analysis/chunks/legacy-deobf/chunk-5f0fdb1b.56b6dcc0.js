(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-5f0fdb1b"], {
  "1bb5": function (arg_1, arg_2, arg_3) {},
  "263e": function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9("1bb5");
  },
  "49a0": function (arg_13, arg_14, arg_15) {
    'use strict';

    arg_15("ee88");
  },
  "57f9": function (arg_19, arg_20, arg_21) {
    'use strict';

    arg_21("75ca");
  },
  "60b1": function (arg_25, arg_26, arg_27) {},
  "75ca": function (arg_31, arg_32, arg_33) {},
  "9b8a": function (arg_37, arg_38, arg_39) {
    'use strict';

    arg_39("c405");
  },
  c405: function (arg_43, arg_44, arg_45) {},
  df9b: function (arg_49, arg_50, arg_51) {
    'use strict';

    arg_51.d(arg_50, "a", function () {
      return v_52;
    }), arg_51("ac1f"), arg_51("00b4");
    function v_52(arg_57) {
      return "string" == typeof arg_57 && arg_57.length >= 6 && /[A-Za-z]/.test(arg_57) && /\d/.test(arg_57);
    }
  },
  e1e9: function (arg_59, arg_60, arg_61) {
    'use strict';

    arg_61("60b1");
  },
  e2d1: function (arg_65, arg_66, arg_67) {
    'use strict';

    arg_67.r(arg_66);
    var v_68 = arg_67("5530"),
      v_69 = (arg_67("99af"), arg_67("b0c0"), arg_67("d3b7"), arg_67("3ca3"), arg_67("ddb0"), arg_67("2b3d"), arg_67("bf19"), arg_67("9861"), arg_67("88a7"), arg_67("271a"), arg_67("5494"), arg_67("a78e")),
      v_70 = arg_67.n(v_69),
      v_71 = arg_67("7424"),
      v_72 = {
        components: {
          VueCropper: arg_67("7e79").VueCropper
        },
        i18n: arg_67("89fe"),
        data: function () {
          return {
            visible: !1,
            id: null,
            confirmLoading: !1,
            fileList: [],
            uploading: !1,
            uploadUrl: v_71.UPLOADUSERAVATAR,
            fileName: "",
            isMobile: !1,
            options: {
              img: "",
              autoCrop: !0,
              autoCropWidth: 200,
              autoCropHeight: 200,
              fixedBox: !0
            },
            previews: {}
          };
        },
        methods: {
          edit: function (arg_113) {
            this.visible = !0, this.id = arg_113;
          },
          close: function () {
            this.id = null, this.visible = !1;
          },
          cancelHandel: function () {
            this.close();
          },
          changeScale: function (arg_115) {
            arg_115 = arg_115 || 1, this.$refs.cropper.changeScale(arg_115);
          },
          rotateLeft: function () {
            this.$refs.cropper.rotateLeft();
          },
          rotateRight: function () {
            this.$refs.cropper.rotateRight();
          },
          beforeUpload: function (arg_117) {
            var v_118 = this;
            this.fileName = arg_117.name;
            var v_119 = new FileReader();
            return v_119.readAsDataURL(arg_117), v_119.onload = function () {
              v_118.options.img = v_119.result;
            }, !1;
          },
          finish: function (arg_123) {
            var v_124 = this,
              v_125 = this,
              v_126 = new FormData();
            "blob" === arg_123 ? this.$refs.cropper.getCropBlob(function (arg_131) {
              var v_132 = window.URL.createObjectURL(arg_131);
              v_124.model = !0, v_124.modelSrc = v_132, v_126.append("file", arg_131, v_124.fileName), v_124.$http.post(v_124.uploadUrl, v_126, {
                contentType: !1,
                processData: !1,
                headers: {
                  Authorization: v_70.a.get("Authorization"),
                  "Content-Type": "application/x-www-form-urlencoded"
                }
              }).then(function (arg_135) {
                var v_136 = arg_135.data;
                2002 === v_136.code ? (v_125.$message.success(v_125.$t("account.settings.basic.UploadAvatarSuccess")), v_125.$emit("UploadAvatarFinish", v_136.path), v_124.visible = !1) : v_125.$message.error(v_125.$t("account.settings.basic.UploadAvatarFailed"));
              });
            }) : this.$refs.cropper.getCropData(function (arg_139) {
              v_124.model = !0, v_124.modelSrc = arg_139;
            });
          },
          realTime: function (arg_141) {
            this.previews = arg_141;
          }
        }
      },
      v_73 = (arg_67("49a0"), arg_67("2877")),
      v_74 = Object(v_73.a)(v_72, function () {
        var v_143 = this,
          v_144 = v_143._self._c;
        return v_144("a-modal", {
          attrs: {
            title: v_143.$t("account.settings.basic.EditAvatar"),
            visible: v_143.visible,
            maskClosable: !1,
            confirmLoading: v_143.confirmLoading,
            width: 800,
            footer: null
          },
          on: {
            cancel: v_143.cancelHandel
          }
        }, [v_144("a-row", [v_144("a-col", {
          style: {
            height: "350px"
          },
          attrs: {
            xs: 24,
            md: 12
          }
        }, [v_144("vue-cropper", {
          ref: "cropper",
          attrs: {
            img: v_143.options.img,
            info: !0,
            autoCrop: v_143.options.autoCrop,
            autoCropWidth: v_143.options.autoCropWidth,
            autoCropHeight: v_143.options.autoCropHeight,
            fixedBox: v_143.options.fixedBox
          },
          on: {
            realTime: v_143.realTime
          }
        })], 1), v_144("a-col", {
          style: {
            height: "350px"
          },
          attrs: {
            xs: 24,
            md: 12
          }
        }, [v_144("div", {
          staticClass: "avatar-upload-preview"
        }, [v_144("img", {
          style: v_143.previews.img,
          attrs: {
            src: v_143.previews.url
          }
        })])])], 1), v_144("br"), v_144("a-row", [v_144("a-col", {
          attrs: {
            lg: 2,
            md: 2
          }
        }, [v_144("a-upload", {
          attrs: {
            name: "file",
            beforeUpload: v_143.beforeUpload,
            showUploadList: !1
          }
        }, [v_144("a-button", {
          attrs: {
            icon: "upload"
          }
        }, [v_143._v(v_143._s(v_143.$t("account.settings.basic.SelectAvatar")))])], 1)], 1), v_144("a-col", {
          attrs: {
            lg: {
              span: 1,
              offset: 2
            },
            md: 2
          }
        }, [v_144("a-button", {
          attrs: {
            icon: "plus"
          },
          on: {
            click: function (arg_147) {
              return v_143.changeScale(1);
            }
          }
        })], 1), v_144("a-col", {
          attrs: {
            lg: {
              span: 1,
              offset: 1
            },
            md: 2
          }
        }, [v_144("a-button", {
          attrs: {
            icon: "minus"
          },
          on: {
            click: function (arg_149) {
              return v_143.changeScale(-1);
            }
          }
        })], 1), v_144("a-col", {
          attrs: {
            lg: {
              span: 1,
              offset: 1
            },
            md: 2
          }
        }, [v_144("a-button", {
          attrs: {
            icon: "undo"
          },
          on: {
            click: v_143.rotateLeft
          }
        })], 1), v_144("a-col", {
          attrs: {
            lg: {
              span: 1,
              offset: 1
            },
            md: 2
          }
        }, [v_144("a-button", {
          attrs: {
            icon: "redo"
          },
          on: {
            click: v_143.rotateRight
          }
        })], 1), v_144("a-col", {
          attrs: {
            lg: {
              span: 2,
              offset: 6
            },
            md: 2
          }
        }, [v_144("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: function (arg_151) {
              return v_143.finish("blob");
            }
          }
        }, [v_143._v(v_143._s(v_143.$t("account.settings.basic.AvatarSave")))])], 1)], 1)], 1);
      }, [], !1, null, "49f2e7fe", null).exports,
      v_75 = arg_67("93d6"),
      v_76 = arg_67("2f62"),
      v_77 = arg_67("b775"),
      v_78 = {
        name: "BasicSetting",
        i18n: arg_67("89fe"),
        components: {
          AvatarModal: v_74
        },
        data: function () {
          return {
            EditForm: this.$form.createForm(this),
            messageShowLoad: !1,
            preview: {},
            isMobile: !1,
            option: {
              img: "/avatar2.jpg",
              info: !0,
              size: 1,
              outputType: "jpeg",
              canScale: !1,
              autoCrop: !0,
              autoCropWidth: 180,
              autoCropHeight: 180,
              fixedBox: !0,
              fixed: !0,
              fixedNumber: [1, 1]
            }
          };
        },
        computed: Object(v_68.a)(Object(v_68.a)({}, Object(v_76.c)("account", ["user"])), {}, {
          isAdmin: function () {
            return this.user && ("Admin" === this.user.Role || "Admin" === this.user.role);
          }
        }),
        created: function () {
          this.GetUserInfo();
        },
        methods: Object(v_68.a)(Object(v_68.a)({}, Object(v_76.d)("account", ["setUser"])), {}, {
          GetUserInfo: function () {
            var v_153 = this;
            this.messageShowLoad = !0, Object(v_75.e)().then(function (arg_155) {
              if (200 == arg_155.data.code) {
                var v_156 = arg_155.data.info;
                v_153.option.img = v_156.avatar;
                var v_157 = {
                  job: v_156.job,
                  name: v_156.name,
                  phone: v_156.phone,
                  profile: v_156.profile,
                  email: v_156.email
                };
                v_153.isAdmin && (v_157.UserName = v_156.Username), v_153.EditForm.setFieldsValue(v_157);
              }
            }).finally(function (arg_161) {
              v_153.messageShowLoad = !1;
            });
          },
          SetUserInfo: function () {
            var v_163 = this,
              v_164 = this;
            this.EditForm.validateFields(function (arg_167) {
              if (!arg_167) {
                var v_168 = {
                  Username: v_163.isAdmin ? v_163.EditForm.getFieldValue("UserName") : void 0,
                  job: v_163.EditForm.getFieldValue("job"),
                  name: v_163.EditForm.getFieldValue("name"),
                  phone: v_163.EditForm.getFieldValue("phone"),
                  profile: v_163.EditForm.getFieldValue("profile"),
                  email: v_163.EditForm.getFieldValue("email")
                };
                v_164.messageShowLoad = !0, Object(v_75.f)(v_168).then(function (arg_171) {
                  200 == arg_171.data.code ? (arg_171.data.token && arg_171.data.expireAt && Object(v_77.h)({
                    token: arg_171.data.token,
                    expireAt: arg_171.data.expireAt
                  }), arg_171.data.user && v_164.setUser(Object.assign({}, v_164.user, arg_171.data.user)), v_164.$message.success(v_164.$t("account.settings.basic.UserUpdateSuccess"))) : v_164.$message.error(1001 == arg_171.data.code ? v_164.$t("account.settings.UserAdd.AddUserExist") : v_164.$t("account.settings.basic.UserUpdateFailed"));
                }).catch(function (arg_173) {
                  v_164.messageShowLoad = !1, v_164.$message.error(v_164.$t("account.settings.basic.UserUpdateFailed"));
                }).finally(function (arg_175) {
                  v_164.messageShowLoad = !1;
                });
              }
            });
          },
          setAvatar: function (arg_177) {
            this.option.img = arg_177, this.user.avatar = this.option.img, this.setUser(this.user);
          }
        })
      },
      v_79 = (arg_67("e1e9"), Object(v_73.a)(v_78, function () {
        var v_179 = this,
          v_180 = v_179._self._c;
        return v_180("a-spin", {
          staticStyle: {
            padding: "1px"
          },
          attrs: {
            spinning: v_179.messageShowLoad,
            tip: v_179.$t("account.settings.basic.loading")
          }
        }, [v_180("div", {
          staticClass: "account-settings-info-view"
        }, [v_180("a-row", {
          attrs: {
            gutter: 16,
            type: "flex",
            justify: "center"
          }
        }, [v_180("a-col", {
          attrs: {
            order: v_179.isMobile ? 2 : 1,
            md: 24,
            lg: 16
          }
        }, [v_180("a-form", {
          attrs: {
            form: v_179.EditForm,
            layout: "vertical"
          }
        }, [v_179.isAdmin ? v_180("a-form-item", {
          attrs: {
            label: v_179.$t("account.settings.basic.UserName")
          }
        }, [v_180("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["UserName", {
              rules: [{
                required: !0,
                message: v_179.$t("account.settings.basic.UserName-message")
              }]
            }],
            expression: "[\n                'UserName',\n                {\n                  rules: [{ required: true, message: $t('account.settings.basic.UserName-message') }],\n                },\n              ]"
          }],
          attrs: {
            placeholder: v_179.$t("account.settings.basic.UserName-message")
          }
        })], 1) : v_179._e(), v_180("a-form-item", {
          attrs: {
            label: v_179.$t("account.settings.basic.name")
          }
        }, [v_180("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["name", {
              rules: [{
                required: !0,
                message: v_179.$t("account.settings.basic.name-message")
              }]
            }],
            expression: "[\n                'name',\n                {\n                  rules: [{ required: true, message: $t('account.settings.basic.name-message') }],\n                },\n              ]"
          }],
          attrs: {
            placeholder: v_179.$t("account.settings.basic.name-message")
          }
        })], 1), v_180("a-form-item", {
          attrs: {
            label: v_179.$t("account.settings.basic.position")
          }
        }, [v_180("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["job", {
              rules: [{
                required: !0,
                message: v_179.$t("account.settings.basic.position-message")
              }]
            }],
            expression: "[\n                'job',\n                {\n                  rules: [{ required: true, message: $t('account.settings.basic.position-message') }],\n                },\n              ]"
          }],
          attrs: {
            placeholder: v_179.$t("account.settings.basic.position-message")
          }
        })], 1), v_180("a-form-item", {
          attrs: {
            label: v_179.$t("account.settings.basic.phone")
          }
        }, [v_180("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["phone", {
              rules: [{
                required: !0,
                message: v_179.$t("account.settings.basic.phone-message")
              }]
            }],
            expression: "[\n                'phone',\n                {\n                  rules: [{ required: true, message: $t('account.settings.basic.phone-message') }],\n                },\n              ]"
          }],
          attrs: {
            placeholder: v_179.$t("account.settings.basic.phone-message")
          }
        })], 1), v_180("a-form-item", {
          attrs: {
            label: v_179.$t("account.settings.basic.email")
          }
        }, [v_180("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["email", {
              rules: [{
                required: !0,
                message: v_179.$t("account.settings.basic.email-message")
              }, {
                type: "email",
                message: v_179.$t("account.settings.basic.email-invalid")
              }]
            }],
            expression: "[\n                'email',\n                {\n                  rules: [\n                      { required: true, message: $t('account.settings.basic.email-message') },\n                      {\n                        type: 'email',\n                        message:  $t('account.settings.basic.email-invalid'),\n                      },\n\n                      ],\n                },\n              ]"
          }],
          attrs: {
            placeholder: v_179.$t("account.settings.basic.email-placeholder")
          }
        })], 1), v_180("a-form-item", {
          attrs: {
            label: v_179.$t("account.settings.basic.profile")
          }
        }, [v_180("a-textarea", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["profile", {
              rules: [{
                required: !0,
                message: v_179.$t("account.settings.basic.profile-message")
              }]
            }],
            expression: "[\n                'profile',\n                {\n                  rules: [{ required: true, message: $t('account.settings.basic.profile-message') }],\n                },\n              ]"
          }],
          attrs: {
            rows: "4",
            placeholder: v_179.$t("account.settings.basic.profile-message")
          }
        })], 1), v_180("a-form-item", [v_180("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: v_179.SetUserInfo
          }
        }, [v_179._v(v_179._s(v_179.$t("account.settings.basic.update")))])], 1)], 1)], 1), v_180("a-col", {
          style: {
            minHeight: "180px"
          },
          attrs: {
            order: 1,
            md: 24,
            lg: 8
          }
        }, [v_180("div", {
          staticClass: "ant-upload-preview",
          on: {
            click: function (arg_183) {
              return v_179.$refs.modal.edit(1);
            }
          }
        }, [v_180("a-icon", {
          staticClass: "upload-icon",
          attrs: {
            type: "cloud-upload-o"
          }
        }), v_180("div", {
          staticClass: "mask"
        }, [v_180("a-icon", {
          attrs: {
            type: "plus"
          }
        })], 1), v_180("img", {
          attrs: {
            src: v_179.option.img
          }
        })], 1)])], 1), v_180("avatar-modal", {
          ref: "modal",
          on: {
            UploadAvatarFinish: v_179.setAvatar
          }
        })], 1)]);
      }, [], !1, null, "d039bd32", null).exports),
      v_80 = arg_67("8237"),
      v_81 = arg_67.n(v_80),
      v_82 = arg_67("df9b"),
      v_83 = {
        name: "SecuritySetting",
        i18n: arg_67("89fe"),
        data: function () {
          return {
            isMobile: !1,
            messageShowLoad: !1,
            EditForm: this.$form.createForm(this)
          };
        },
        methods: {
          SetUserPassword: function () {
            var v_185 = this,
              v_186 = this;
            this.EditForm.validateFields(function (arg_189) {
              if (!arg_189) {
                var v_190 = {
                  oldPassword: v_81()(v_185.EditForm.getFieldValue("OldPassword")),
                  newPassword: v_81()(v_185.EditForm.getFieldValue("ConfirmPassword"))
                };
                v_186.messageShowLoad = !0, Object(v_75.g)(v_190).then(function (arg_193) {
                  200 == arg_193.data.code ? v_186.$message.success(v_186.$t("account.settings.security.PasswordUpdateSuccess")) : v_186.$message.error(v_186.$t("account.settings.security.PasswordUpdateFailed"));
                }).catch(function (arg_195) {
                  v_186.messageShowLoad = !1, v_186.$message.error(v_186.$t("account.settings.security.PasswordUpdateFailed"));
                }).finally(function (arg_197) {
                  v_186.messageShowLoad = !1;
                });
              }
            });
          },
          handleConfirmBlur: function (arg_199) {
            var v_200 = arg_199.target.value;
            this.confirmDirty = this.confirmDirty || !!v_200;
          },
          compareToFirstPassword: function (arg_203, arg_204, arg_205) {
            var v_206 = this.EditForm;
            arg_204 && arg_204 !== v_206.getFieldValue("NewPassword") ? arg_205(this.$t("account.settings.security.PasswordNotSame")) : arg_205();
          },
          validateToNextPassword: function (arg_211, arg_212, arg_213) {
            var v_214 = this.EditForm;
            arg_212 && this.confirmDirty && v_214.validateFields(["ConfirmPassword"], {
              force: !0
            }), arg_213();
          },
          validatePasswordComplexityRule: function (arg_219, arg_220, arg_221) {
            arg_220 && !Object(v_82.a)(arg_220) ? arg_221(this.$t("account.settings.security.password-complexity")) : arg_221();
          }
        }
      },
      v_84 = (arg_67("57f9"), Object(v_73.a)(v_83, function () {
        var v_225 = this,
          v_226 = v_225._self._c;
        return v_226("a-spin", {
          staticStyle: {
            padding: "1px"
          },
          attrs: {
            spinning: v_225.messageShowLoad,
            tip: v_225.$t("account.settings.basic.loading")
          }
        }, [v_226("a-form", {
          attrs: {
            form: v_225.EditForm,
            layout: "vertical"
          },
          on: {
            submit: v_225.SetUserPassword
          }
        }, [v_226("a-form-item", {
          attrs: {
            label: v_225.$t("account.settings.security.OldPassword")
          }
        }, [v_226("a-input-password", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["OldPassword", {
              rules: [{
                required: !0,
                message: v_225.$t("account.settings.security.OldPassword")
              }]
            }],
            expression: "[\n                'OldPassword',\n                {\n                  rules: [\n                      { required: true, message: $t('account.settings.security.OldPassword') },\n                     ],\n                },\n              ]"
          }]
        })], 1), v_226("a-form-item", {
          attrs: {
            label: v_225.$t("account.settings.security.NewPassword")
          }
        }, [v_226("a-input-password", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["NewPassword", {
              rules: [{
                required: !0,
                message: v_225.$t("account.settings.security.NewPassword")
              }, {
                validator: v_225.validatePasswordComplexityRule
              }, {
                validator: v_225.validateToNextPassword
              }]
            }],
            expression: "[\n        'NewPassword',\n        {\n          rules: [\n            {\n              required: true,\n              message: $t('account.settings.security.NewPassword'),\n            },\n            {\n              validator: validatePasswordComplexityRule,\n            },\n            {\n              validator: validateToNextPassword,\n            },\n          ],\n        },\n      ]"
          }],
          attrs: {
            placeholder: v_225.$t("account.settings.security.NewPassword")
          }
        })], 1), v_226("a-form-item", {
          attrs: {
            label: v_225.$t("account.settings.security.ConfirmNewPassword")
          }
        }, [v_226("a-input-password", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["ConfirmPassword", {
              rules: [{
                required: !0,
                message: v_225.$t("account.settings.security.ConfirmNewPassword-description")
              }, {
                validator: v_225.compareToFirstPassword
              }]
            }],
            expression: "[\n        'ConfirmPassword',\n        {\n          rules: [\n            {\n              required: true,\n              message: $t('account.settings.security.ConfirmNewPassword-description'),\n            },\n            {\n              validator: compareToFirstPassword,\n            },\n          ],\n        },\n      ]"
          }],
          attrs: {
            type: "password",
            placeholder: v_225.$t("account.settings.security.ConfirmNewPassword")
          },
          on: {
            blur: v_225.handleConfirmBlur
          }
        })], 1), v_226("a-form-item", [v_226("a-button", {
          attrs: {
            type: "primary",
            "html-type": "submit"
          }
        }, [v_225._v(v_225._s(v_225.$t("account.settings.security.modify")))])], 1)], 1)], 1);
      }, [], !1, null, "682c1f00", null).exports),
      v_85 = (arg_67("c19f"), arg_67("ace4"), arg_67("2c66"), arg_67("249d"), arg_67("40e9"), arg_67("5cc6"), arg_67("907a"), arg_67("9a8c"), arg_67("a975"), arg_67("735e"), arg_67("c1ac"), arg_67("d139"), arg_67("3a7b"), arg_67("986a"), arg_67("1d02"), arg_67("d5d6"), arg_67("82f8"), arg_67("e91f"), arg_67("60bd"), arg_67("5f96"), arg_67("3280"), arg_67("3fcc"), arg_67("ca91"), arg_67("25a1"), arg_67("cd26"), arg_67("3c5d"), arg_67("2954"), arg_67("649e"), arg_67("219c"), arg_67("170b"), arg_67("b39a"), arg_67("6ce5"), arg_67("2834"), arg_67("72f7"), arg_67("4ea1"), arg_67("81b2"), arg_67("0eb6"), arg_67("b7ef"), arg_67("8bd4"), {
        name: "DeviceSecurity",
        i18n: arg_67("89fe"),
        data: function () {
          return {
            messageShowLoad: !1,
            devicePlatformVisible: !1,
            deviceBindingLoading: !1,
            deviceBindingPlatform: "windows",
            deviceBindEnabled: !1
          };
        },
        computed: Object(v_68.a)(Object(v_68.a)({}, Object(v_76.c)("account", ["user"])), {}, {
          isAdmin: function () {
            return this.user && ("Admin" === this.user.Role || "Admin" === this.user.role);
          }
        }),
        created: function () {
          this.loadUserInfo();
        },
        methods: {
          loadUserInfo: function () {
            var v_229 = this;
            this.messageShowLoad = !0, Object(v_75.e)().then(function (arg_231) {
              200 === arg_231.data.code && (v_229.deviceBindEnabled = !!arg_231.data.info.device_bind_enabled);
            }).finally(function () {
              v_229.messageShowLoad = !1;
            });
          },
          openDeviceBinding: function () {
            this.deviceBindingPlatform = "windows", this.devicePlatformVisible = !0;
          },
          bindDevice: function () {
            var v_233 = this,
              v_234 = this.user && (this.user.Uuid || this.user.uuid);
            v_234 ? (this.devicePlatformVisible = !1, this.deviceBindingLoading = !0, Object(v_75.j)({
              Uuid: v_234,
              Enabled: !0,
              Platform: this.deviceBindingPlatform
            }).then(function (arg_237) {
              if (200 === arg_237.data.code) {
                v_233.downloadInstaller(arg_237.data.installer, arg_237.data.filename), v_233.deviceBindEnabled = !0;
                var v_238 = "android" === v_233.deviceBindingPlatform || "ios" === v_233.deviceBindingPlatform;
                v_233.$message.success(v_238 ? "移动端证书包已下载，请在 App 登录页导入" : "安装包已下载，请在目标设备运行");
              } else v_233.$message.error(arg_237.data.msg || "证书生成失败");
            }).finally(function () {
              v_233.deviceBindingLoading = !1;
            })) : this.$message.error("无法获取当前管理员账号");
          },
          downloadInstaller: function (arg_241, arg_242) {
            if (arg_241) {
              for (var v_243 = window.atob(arg_241), v_244 = new Uint8Array(v_243.length), v_245 = 0; v_245 < v_243.length; v_245++) v_244[v_245] = v_243.charCodeAt(v_245);
              var v_246 = new Blob([v_244], {
                  type: "application/octet-stream"
                }),
                v_247 = window.URL.createObjectURL(v_246),
                v_248 = document.createElement("a");
              v_248.href = v_247, v_248.download = arg_242 || "device-installer", document.body.appendChild(v_248), v_248.click(), document.body.removeChild(v_248), window.URL.revokeObjectURL(v_247);
            } else this.$message.error("服务器未返回安装包");
          }
        }
      }),
      v_86 = (arg_67("9b8a"), Object(v_73.a)(v_85, function () {
        var v_257 = this,
          v_258 = v_257._self._c;
        return v_258("a-spin", {
          staticStyle: {
            padding: "1px"
          },
          attrs: {
            spinning: v_257.messageShowLoad,
            tip: "加载中..."
          }
        }, [v_258("div", {
          staticClass: "device-security"
        }, [v_258("a-divider", [v_257._v("超级管理员设备安全")]), v_258("div", {
          staticClass: "device-binding-status"
        }, [v_258("span", [v_257._v("设备绑定")]), v_257.deviceBindEnabled ? v_258("a-tag", {
          attrs: {
            color: "green"
          }
        }, [v_257._v("已绑定")]) : v_258("a-tag", [v_257._v("未绑定")])], 1), v_258("a-button", {
          attrs: {
            type: "default",
            icon: "lock",
            loading: v_257.deviceBindingLoading
          },
          on: {
            click: v_257.openDeviceBinding
          }
        }, [v_257._v(" " + v_257._s(v_257.deviceBindEnabled ? "重新生成证书" : "绑定当前设备") + " ")]), v_258("p", {
          staticClass: "device-binding-hint"
        }, [v_257._v(" 绑定后超级管理员只能在导入证书的设备登录。证书丢失时，需要由维护人员连接数据库清除系统用户表中的绑定字段。 ")])], 1), v_258("a-modal", {
          attrs: {
            title: "选择目标系统",
            "ok-text": "生成安装包",
            "cancel-text": "取消"
          },
          on: {
            ok: v_257.bindDevice
          },
          model: {
            value: v_257.devicePlatformVisible,
            callback: function (arg_261) {
              v_257.devicePlatformVisible = arg_261;
            },
            expression: "devicePlatformVisible"
          }
        }, [v_258("a-radio-group", {
          model: {
            value: v_257.deviceBindingPlatform,
            callback: function (arg_263) {
              v_257.deviceBindingPlatform = arg_263;
            },
            expression: "deviceBindingPlatform"
          }
        }, [v_258("a-radio", {
          attrs: {
            value: "windows"
          }
        }, [v_257._v("Windows")]), v_258("a-radio", {
          attrs: {
            value: "linux"
          }
        }, [v_257._v("Linux")]), v_258("a-radio", {
          attrs: {
            value: "android"
          }
        }, [v_257._v("Android")]), v_258("a-radio", {
          attrs: {
            value: "ios"
          }
        }, [v_257._v("iOS")])], 1), v_258("p", {
          staticClass: "device-binding-hint"
        }, [v_257._v(" 安装包只包含当前超级管理员的客户端证书，重新生成后旧证书会失效。 ")])], 1)], 1);
      }, [], !1, null, "837904f8", null).exports),
      v_87 = {
        i18n: arg_67("89fe"),
        data: function () {
          return {
            mode: "inline",
            page: {},
            openKeys: "basic",
            selectedKeys: [],
            isMobile: !1,
            preview: {},
            option: {
              img: "/avatar2.jpg",
              info: !0,
              size: 1,
              outputType: "jpeg",
              canScale: !1,
              autoCrop: !0,
              autoCropWidth: 180,
              autoCropHeight: 180,
              fixedBox: !0,
              fixed: !0,
              fixedNumber: [1, 1]
            },
            pageTitle: ""
          };
        },
        components: {
          BasicSetting: v_79,
          SecuritySetting: v_84,
          DeviceSecurity: v_86
        },
        computed: Object(v_68.a)(Object(v_68.a)({}, Object(v_76.c)("account", ["user"])), {}, {
          isAdmin: function () {
            return this.user && ("Admin" === this.user.Role || "Admin" === this.user.role);
          }
        }),
        mounted: function () {
          this.updateMenu();
        },
        methods: {
          onOpenChange: function (arg_265) {
            this.openKeys = arg_265;
          },
          updateMenu: function () {
            var v_267 = this.$route.matched.concat();
            this.selectedKeys = [v_267.pop().path];
          }
        },
        watch: {
          $route: function (arg_269) {
            this.updateMenu();
          }
        }
      },
      v_88 = (arg_67("263e"), Object(v_73.a)(v_87, function () {
        var v_271 = this,
          v_272 = v_271._self._c;
        return v_272("div", {
          staticClass: "page-header-index-wide"
        }, [v_272("a-card", {
          style: {
            height: "100%"
          },
          attrs: {
            bordered: !1,
            bodyStyle: {
              padding: "16px 0",
              height: "100%"
            }
          }
        }, [v_272("div", {
          staticClass: "account-settings-info-main",
          class: {
            mobile: v_271.isMobile
          }
        }, [v_272("div", {
          staticClass: "account-settings-info-left"
        }, [v_272("a-menu", {
          class: ["avatar-menu"],
          style: {
            border: "0",
            width: v_271.isMobile ? "560px" : "auto"
          },
          attrs: {
            mode: v_271.isMobile ? "horizontal" : "inline",
            selectedKeys: v_271.selectedKeys,
            type: "inner"
          }
        }, [v_272("a-menu-item", {
          key: "/account/settings/basic",
          class: "basic" == v_271.openKeys ? "ant-menu-item ant-menu-item-selected" : "",
          on: {
            click: function (arg_275) {
              return v_271.onOpenChange("basic");
            }
          }
        }, [v_271._v(" " + v_271._s(v_271.$t("account.settings.menuMap.basic")) + " ")]), v_272("a-menu-item", {
          key: "/account/settings/security",
          class: "security" == v_271.openKeys ? "ant-menu-item ant-menu-item-selected" : "",
          on: {
            click: function (arg_277) {
              return v_271.onOpenChange("security");
            }
          }
        }, [v_271._v(" " + v_271._s(v_271.$t("account.settings.menuMap.security")) + " ")]), v_271.isAdmin ? v_272("a-menu-item", {
          key: "/account/settings/device",
          class: "device" == v_271.openKeys ? "ant-menu-item ant-menu-item-selected" : "",
          on: {
            click: function (arg_279) {
              return v_271.onOpenChange("device");
            }
          }
        }, [v_271._v(" 设备安全 ")]) : v_271._e()], 1)], 1), v_272("div", {
          staticClass: "account-settings-info-right"
        }, ["basic" == v_271.openKeys ? v_272("basic-setting") : v_271._e(), "security" == v_271.openKeys ? v_272("security-setting") : v_271._e(), "device" == v_271.openKeys ? v_272("device-security") : v_271._e()], 1)])])], 1);
      }, [], !1, null, "fdb76a3c", null));
    arg_66.default = v_88.exports;
  },
  ee88: function (arg_281, arg_282, arg_283) {}
}]);