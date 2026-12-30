(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-a0afa286"], {
  "0bcd": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3("819e");
  },
  2806: function (arg_7, arg_8, arg_9) {},
  "7ffe": function (arg_13, arg_14, arg_15) {
    'use strict';

    arg_15("2806");
  },
  "819e": function (arg_19, arg_20, arg_21) {},
  a351: function (arg_25, arg_26, arg_27) {
    'use strict';

    arg_27.r(arg_26), arg_27("b0c0");
    var v_28 = arg_27("b85c"),
      v_29 = arg_27("5530"),
      v_30 = (arg_27("99af"), arg_27("14d9"), arg_27("d3b7"), arg_27("0643"), arg_27("9a9a"), arg_27("d808")),
      v_31 = arg_27("93d6"),
      v_32 = arg_27("b775"),
      v_33 = arg_27("2f62"),
      v_34 = arg_27("8237"),
      v_35 = arg_27.n(v_34),
      v_36 = arg_27("89a5"),
      v_37 = {
        name: "Login",
        i18n: arg_27("89fe"),
        components: {
          CommonLayout: v_30.a
        },
        data: function () {
          return {
            logging: !1,
            error: "",
            form: this.$form.createForm(this)
          };
        },
        created: function () {
          if (this.isMobile) {
            var v_55 = localStorage.getItem("phoneUser"),
              v_56 = localStorage.getItem("phonePassword");
            v_55 && v_56 && this.autoLogin(v_55, v_56);
          } else this.$router.push("/login");
        },
        computed: Object(v_29.a)(Object(v_29.a)({}, Object(v_33.e)("setting", ["langList", "isMobile", "lang"])), {}, {
          systemName: function () {
            return this.$store.state.setting.systemName;
          },
          systemLogo: function () {
            return this.$store.state.setting.SystemLogo;
          }
        }),
        methods: Object(v_29.a)(Object(v_29.a)(Object(v_29.a)({}, Object(v_33.d)("setting", ["setLang"])), Object(v_33.d)("account", ["setUser", "setPermissions", "setRoles", "setRoutesConfig"])), {}, {
          autoLogin: function (arg_59, arg_60) {
            var v_61 = this,
              v_62 = arg_59,
              v_63 = arg_60;
            Object(v_31.m)(v_62, v_63).then(this.afterLogin).catch(function () {
              v_61.logging = !1, v_61.$message.error(v_61.$t("loginPage.serverError"), 3);
            });
          },
          onSubmit: function (arg_69) {
            var v_70 = this;
            arg_69.preventDefault(), this.form.validateFields(function (arg_73) {
              if (!arg_73) {
                v_70.logging = !0;
                var v_74 = v_70,
                  v_75 = v_70.form.getFieldValue("name"),
                  v_76 = v_35()(v_70.form.getFieldValue("password"));
                localStorage.setItem("phoneUser", v_75), localStorage.setItem("phonePassword", v_76), Object(v_31.m)(v_75, v_76).then(v_70.afterLogin).catch(function () {
                  v_74.logging = !1, localStorage.removeItem("phoneUser"), localStorage.removeItem("phonePassword"), v_74.$message.error(v_74.$t("loginPage.serverError"), 3);
                });
              }
            });
          },
          hasBackendMenu: function (arg_81) {
            if (!Array.isArray(arg_81)) return !1;
            var v_82 = function (arg_85) {
              return !!Array.isArray(arg_85) && arg_85.some(function (arg_87) {
                return !(!arg_87 || !arg_87.router) && ("root" !== arg_87.router && "Application" !== arg_87.router || v_82(arg_87.children));
              });
            };
            return v_82(arg_81);
          },
          getFirstMenuPath: function (arg_89) {
            var v_90 = function (arg_93, arg_94) {
              if (!Array.isArray(arg_93)) return "";
              var v_95,
                v_96 = Object(v_28.a)(arg_93);
              try {
                for (v_96.s(); !(v_95 = v_96.n()).done;) {
                  var v_97 = v_95.value;
                  if (v_97 && v_97.router) {
                    var v_98 = "root" === v_97.router ? "" : "".concat(arg_94, "/").concat(v_97.router);
                    if ("root" !== v_97.router) return v_98;
                    var v_99 = v_90(v_97.children, v_98);
                    if (v_99) return v_99;
                  }
                }
              } catch (v_107) {
                v_96.e(v_107);
              } finally {
                v_96.f();
              }
              return "";
            };
            return v_90(arg_89, "") || "/dashboard";
          },
          afterLogin: function (arg_109) {
            this.logging = !1;
            var v_110 = arg_109.data;
            if (1000 == v_110.code) {
              var v_111 = v_110.data,
                v_112 = v_111.user,
                v_113 = v_111.roles,
                v_114 = v_111.permissions,
                v_115 = this.hasBackendMenu(v_112.Menu);
              this.setUser(v_112), this.setRoles(v_113), this.setPermissions(v_114 || []), this.setRoutesConfig(v_112.Menu), Object(v_36.d)(v_112.Menu), Object(v_32.h)({
                token: v_110.data.token,
                expireAt: v_110.data.expireAt
              }), v_112.ProjectUUID ? (Object(v_32.h)({
                token: v_112.ProjectUUID
              }, v_32.a.AUTH1), v_115 ? this.$router.push(this.getFirstMenuPath(v_112.Menu)) : this.$router.push("/UserDisplayList/" + v_112.Uuid), this.$message.success(this.$t("loginPage.logonSuccess"), 3)) : (localStorage.removeItem("phoneUser"), localStorage.removeItem("phonePassword"), this.$message.error(this.$t("loginPage.userLoginTips"), 3));
            } else localStorage.removeItem("phoneUser"), localStorage.removeItem("phonePassword"), this.$message.error(this.$t("loginPage.logonFailed"), 3);
          }
        })
      },
      v_38 = (arg_27("7ffe"), arg_27("2877")),
      v_39 = Object(v_38.a)(v_37, function () {
        var v_123 = this,
          v_124 = v_123._self._c;
        return v_124("common-layout", [v_124("div", {
          staticClass: "top"
        }, [v_124("div", {
          staticClass: "header"
        }, [v_124("img", {
          staticClass: "logo",
          attrs: {
            alt: "logo",
            src: v_123.systemLogo
          }
        })])]), v_124("div", {
          staticClass: "login"
        }, [v_124("a-form", {
          attrs: {
            form: v_123.form
          },
          on: {
            submit: v_123.onSubmit
          }
        }, [v_124("a-tabs", {
          staticStyle: {
            padding: "0 2px"
          },
          attrs: {
            size: "large",
            tabBarStyle: {
              textAlign: "center"
            }
          }
        }, [v_124("a-tab-pane", {
          key: "1",
          attrs: {
            tab: v_123.$t("loginPage.loginTab")
          }
        }, [v_124("a-alert", {
          directives: [{
            name: "show",
            rawName: "v-show",
            value: v_123.error,
            expression: "error"
          }],
          staticStyle: {
            "margin-bottom": "24px"
          },
          attrs: {
            type: "error",
            closable: !0,
            message: v_123.error,
            showIcon: ""
          }
        }), v_124("a-form-item", [v_124("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["name", {
              rules: [{
                required: !0,
                message: v_123.$t("loginPage.logonUserTips"),
                whitespace: !0
              }]
            }],
            expression: "['name', {rules: [{ required: true, message:  $t('loginPage.logonUserTips'), whitespace: true}]}]"
          }],
          staticClass: "form-control",
          attrs: {
            autocomplete: "autocomplete",
            size: "large"
          }
        }, [v_124("a-icon", {
          staticStyle: {
            position: "absolute",
            right: "-15px",
            color: "#13c2c2",
            "font-size": "20px"
          },
          attrs: {
            slot: "prefix",
            type: "user"
          },
          slot: "prefix"
        })], 1)], 1), v_124("a-form-item", [v_124("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["password", {
              rules: [{
                required: !0,
                message: v_123.$t("loginPage.logonPasswordTips"),
                whitespace: !0
              }]
            }],
            expression: "['password', {rules: [{ required: true, message: $t('loginPage.logonPasswordTips'), whitespace: true}]}]"
          }],
          staticClass: "form-control",
          attrs: {
            size: "large",
            autocomplete: "autocomplete",
            type: "password"
          }
        }, [v_124("a-icon", {
          staticStyle: {
            position: "absolute",
            right: "-15px",
            color: "#13c2c2",
            "font-size": "20px"
          },
          attrs: {
            slot: "prefix",
            type: "lock",
            size: "large"
          },
          slot: "prefix"
        })], 1)], 1)], 1)], 1), v_124("a-form-item", [v_124("a-button", {
          staticClass: "login",
          staticStyle: {
            width: "100%",
            "margin-top": "2px"
          },
          attrs: {
            loading: v_123.logging,
            size: "large",
            htmlType: "submit",
            type: "primary"
          }
        }, [v_123._v(v_123._s(v_123.$t("loginPage.logonBtn")))])], 1)], 1), v_124("div", [v_124("a-breadcrumb", v_123._l(v_123.langList, function (arg_127) {
          return v_124("a-breadcrumb-item", {
            key: arg_127.key
          }, [v_124("a", {
            on: {
              click: function (arg_129) {
                return v_123.setLang(arg_127.key);
              }
            }
          }, [v_123._v(v_123._s(arg_127.name))])]);
        }), 1)], 1)], 1)]);
      }, [], !1, null, "62cb8f58", null);
    arg_26.default = v_39.exports;
  },
  d808: function (arg_131, arg_132, arg_133) {
    'use strict';

    var v_134 = arg_133("5530"),
      v_135 = arg_133("613e"),
      v_136 = arg_133("2f62"),
      v_137 = {
        name: "CommonLayout",
        components: {
          PageFooter: v_135.a
        },
        computed: Object(v_134.a)({}, Object(v_136.e)("setting", ["footerLinks", "copyright"]))
      },
      v_138 = (arg_133("0bcd"), arg_133("2877")),
      v_139 = Object(v_138.a)(v_137, function () {
        var v_149 = this,
          v_150 = v_149._self._c;
        return v_150("div", {
          staticClass: "common-layout"
        }, [v_150("div", {
          staticClass: "content"
        }, [v_149._t("default")], 2), v_150("page-footer", {
          attrs: {
            "link-list": v_149.footerLinks,
            copyright: v_149.copyright
          }
        })], 1);
      }, [], !1, null, "63c094a6", null);
    arg_132.a = v_139.exports;
  }
}]);