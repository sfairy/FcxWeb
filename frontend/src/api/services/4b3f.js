// Recovered external module 4b3f (mapped from original bundle evidence).
import { interopDefault as __interopDefault } from "@/utils/runtime";
// Extracted shared module 4b3f
import * as module_10 from "@/utils/modules/b85c";
import * as module_11 from "@/constants/modules/5530";
import * as module_12 from "@/constants/modules/93d6";
import * as module_13 from "@/api/services/b775";
import * as module_14 from "@/utils/modules/89a5";
import * as module_15 from "@/constants/modules/2f62";
import * as module_16 from "@/constants/modules/8237";
import * as module_18 from "@/constants/modules/1d40";
import * as module_20 from "@/utils/modules/2877";
import * as __req_89fe from "@/constants/modules/89fe";
const local17 = __interopDefault(module_16.a !== undefined ? module_16.a : module_16.default !== undefined ? module_16.default : module_16);
var record19 = {
    name: "Login",
    components: {},
    i18n: __req_89fe,
    data: function () {
      return {
        logging: false,
        error: "",
        form: this.$form.createForm(this)
      };
    },
    computed: module_11.a(module_11.a({}, module_15.e("setting", ["langList", "isMobile", "lang", "skeletonLoading"])), {}, {
      systemName: function () {
        return this.$store.state.setting.systemName;
      },
      systemLogo: function () {
        return this.$store.state.setting.SystemLogo;
      },
      systemLoginBg: function () {
        return this.$store.state.setting.systemLoginBg;
      },
      styleVar: function () {
        return {
          "--bgImage": "url('".concat(this.$store.state.setting.systemBg, "')")
        };
      }
    }),
    mounted: function () {},
    created: function () {
      this.isMobile && this.$router.push("/loginPhone");
      this.GetSystemCas();
      var local37 = localStorage.getItem("autologin"),
        local38 = localStorage.getItem("User"),
        local39 = localStorage.getItem("Password");
      local37 && local38 && local39 && this.autoLogin(local38, local39);
    },
    methods: module_11.a(module_11.a(module_11.a({}, module_15.d("setting", ["setLang"])), module_15.d("account", ["setUser", "setPermissions", "setRoles", "setRoutesConfig"])), {}, {
      autoLogin: function (param43, param44) {
        var vm45 = this,
          local46 = param43,
          local47 = param44;
        module_12.m(local46, local47).then(this.afterLogin).catch(function () {
          vm45.logging = false;
          vm45.$message.error(vm45.$t("loginPage.serverError"), 3);
        });
      },
      onSubmit: function (param53) {
        var vm54 = this;
        param53.preventDefault();
        this.form.validateFields(function (param57) {
          if (!param57) {
            vm54.logging = true;
            var local58 = vm54,
              local59 = vm54.form.getFieldValue("name"),
              local60 = local17()(vm54.form.getFieldValue("password")),
              local61 = vm54.form.getFieldValue("autologin");
            local61 && (localStorage.setItem("autologin", local61), localStorage.setItem("User", local59), localStorage.setItem("Password", local60));
            module_12.m(local59, local60).then(vm54.afterLogin).catch(function () {
              local58.logging = false;
              local58.$message.error(local58.$t("loginPage.serverError"), 3);
            });
          }
        });
      },
      hasBackendMenu: function (param67) {
        if (!Array.isArray(param67)) return false;
        var handler68 = function (param71) {
          return !!Array.isArray(param71) && param71.some(function (param73) {
            return !(!param73 || !param73.router) && ("root" !== param73.router && "Application" !== param73.router || handler68(param73.children));
          });
        };
        return handler68(param67);
      },
      getFirstMenuPath: function (param75) {
        var handler76 = function (param79, param80) {
          if (!Array.isArray(param79)) return "";
          var local81,
            local82 = module_10.a(param79);
          try {
            for (local82.s(); !(local81 = local82.n()).done;) {
              var local83 = local81.value;
              if (local83 && local83.router) {
                var local84 = "root" === local83.router ? "" : "".concat(param80, "/").concat(local83.router);
                if ("root" !== local83.router) return local84;
                var local85 = handler76(local83.children, local84);
                if (local85) return local85;
              }
            }
          } catch (local93) {
            local82.e(local93);
          } finally {
            local82.f();
          }
          return "";
        };
        return handler76(param75, "") || "/dashboard";
      },
      afterLogin: function (param95) {
        this.logging = false;
        var local96 = param95.data;
        if (local96.code == 1000) {
          var local97 = local96.data,
            local98 = local97.user,
            local99 = local97.roles,
            local100 = local97.permissions,
            local101 = local99 && local99[0] ? local99[0].id : "",
            local102 = this.hasBackendMenu(local98.Menu);
          if (this.setUser(local98), this.setRoles(local99), this.setPermissions(local100 || []), this.setRoutesConfig(local98.Menu), localStorage.setItem("LoginFrom", "/login"), module_14.d(local98.Menu), module_13.h({
            token: local96.data.token,
            expireAt: local96.data.expireAt
          }), "Admin" === local101) return module_13.f(module_13.a.AUTH1), this.$router.push("/project"), void this.$message.success(this.$t("loginPage.logonSuccess"), 3);
          "Admin" !== local101 && local98.ProjectUUID && module_13.h({
            token: local98.ProjectUUID
          }, module_13.a.AUTH1);
          local102 ? this.$router.push(this.getFirstMenuPath(local98.Menu)) : local98.ProjectUUID ? this.$router.push("/UserDisplayList/" + local98.Uuid) : "Operator" == local101 ? this.$router.push("/dashboard") : this.$router.push("/project");
          this.$message.success(this.$t("loginPage.logonSuccess"), 3);
        } else this.$message.error(this.$t("loginPage.logonFailed"), 3);
      },
      GetSystemCas: function () {
        var vm111 = this;
        module_18.D().then(function (param113) {
          if (module_13.c() && null != param113.data.list.UserData) {
            var local114 = param113.data.list.UserData,
              local115 = local114.user,
              local116 = local114.roles,
              local117 = local114.permissions;
            if (vm111.setUser(local115), vm111.setRoles(local116), vm111.setPermissions(local117 || []), vm111.setRoutesConfig(local115.Menu), module_14.d(local115.Menu), "Admin" == local116[0].id) return module_13.f(module_13.a.AUTH1), void vm111.$router.push("/project");
            "Admin" != local116[0].id && local115.ProjectUUID && module_13.h({
              token: local115.ProjectUUID
            }, module_13.a.AUTH1);
          }
        }).catch(function (param123) {});
      }
    })
  },
  local21 = module_20.a(record19, function () {
    var vm125 = this,
      local126 = vm125._self._c;
    return local126("div", {
      staticClass: "boxer",
      style: vm125.styleVar
    }, [local126("div", {
      staticClass: "header"
    }, [local126("div", {
      staticClass: "inner-header flex"
    }, [local126("div", {
      staticClass: "box1"
    }, [local126("div", {
      staticClass: "middle1"
    }, [local126("div", {
      staticClass: "middle_left"
    }, [local126("a-skeleton", {
      attrs: {
        loading: vm125.skeletonLoading,
        active: ""
      }
    }, [local126("img", {
      staticStyle: {
        width: "670px",
        height: "600px",
        "object-fit": "cover"
      },
      attrs: {
        src: vm125.systemLoginBg
      }
    })])], 1), local126("div", {
      staticClass: "middle_right"
    }, [local126("div", {
      staticClass: "mr_box"
    }, [local126("div", [local126("div", [local126("a-skeleton", {
      attrs: {
        loading: vm125.skeletonLoading,
        active: ""
      }
    }, [local126("img", {
      staticStyle: {
        width: "128px",
        height: "128px"
      },
      attrs: {
        src: vm125.systemLogo,
        alt: "logo"
      }
    })])], 1), local126("h2", [vm125._v(vm125._s(vm125.$t("loginPage.logonBtn")) + " ")])]), local126("a-form", {
      attrs: {
        form: vm125.form
      },
      on: {
        submit: vm125.onSubmit
      }
    }, [local126("a-alert", {
      directives: [{
        name: "show",
        rawName: "v-show",
        value: vm125.error,
        expression: "error"
      }],
      staticStyle: {
        "margin-bottom": "24px"
      },
      attrs: {
        type: "error",
        closable: true,
        message: vm125.error,
        showIcon: ""
      }
    }), local126("a-form-item", [local126("a-input", {
      directives: [{
        name: "decorator",
        rawName: "v-decorator",
        value: ["name", {
          rules: [{
            required: true,
            message: vm125.$t("loginPage.logonUserTips"),
            whitespace: true
          }]
        }],
        expression: "['name', {rules: [{ required: true, message:  $t('loginPage.logonUserTips'), whitespace: true}]}]"
      }],
      staticClass: "form-control",
      attrs: {
        autocomplete: "autocomplete",
        size: "large"
      }
    }, [local126("a-icon", {
      staticStyle: {
        position: "absolute",
        top: "-5px",
        right: "-15px",
        color: "#13c2c2",
        "font-size": "20px"
      },
      attrs: {
        slot: "prefix",
        type: "user"
      },
      slot: "prefix"
    })], 1)], 1), local126("a-form-item", {
      staticStyle: {
        "margin-bottom": "5px"
      }
    }, [local126("a-input", {
      directives: [{
        name: "decorator",
        rawName: "v-decorator",
        value: ["password", {
          rules: [{
            required: true,
            message: vm125.$t("loginPage.logonPasswordTips"),
            whitespace: true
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
    }, [local126("a-icon", {
      staticStyle: {
        position: "absolute",
        top: "-5px",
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
    })], 1)], 1), local126("a-form-item", {
      staticStyle: {
        "margin-bottom": "5px"
      }
    }, [local126("a-checkbox", {
      directives: [{
        name: "decorator",
        rawName: "v-decorator",
        value: ["autologin"],
        expression: "['autologin']"
      }],
      staticStyle: {
        float: "left"
      }
    }, [vm125._v(vm125._s(vm125.$t("loginPage.AutoLogin")))])], 1), local126("a-form-item", [local126("a-button", {
      staticClass: "login",
      staticStyle: {
        width: "100%",
        "margin-top": "2px"
      },
      attrs: {
        loading: vm125.logging,
        size: "large",
        htmlType: "submit",
        type: "primary"
      }
    }, [vm125._v(vm125._s(vm125.$t("loginPage.logonBtn")))])], 1), local126("div", [local126("a-breadcrumb", vm125._l(vm125.langList, function (param129) {
      return local126("a-breadcrumb-item", {
        key: param129.key
      }, [local126("a", {
        on: {
          click: function (param131) {
            return vm125.setLang(param129.key);
          }
        }
      }, [vm125._v(vm125._s(param129.name))])]);
    }), 1)], 1)], 1)], 1)])])])]), local126("div", [local126("svg", {
      staticClass: "waves",
      attrs: {
        xmlns: "http://www.w3.org/2000/svg",
        "xmlns:xlink": "http://www.w3.org/1999/xlink",
        viewBox: "0 24 150 28",
        preserveAspectRatio: "none",
        "shape-rendering": "auto"
      }
    }, [local126("defs", [local126("path", {
      attrs: {
        id: "gentle-wave",
        d: "M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
      }
    })]), local126("g", {
      staticClass: "parallax"
    }, [local126("use", {
      attrs: {
        "xlink:href": "#gentle-wave",
        x: "48",
        y: "0",
        fill: "rgba(255,255,255,0.7"
      }
    }), local126("use", {
      attrs: {
        "xlink:href": "#gentle-wave",
        x: "48",
        y: "3",
        fill: "rgba(255,255,255,0.5)"
      }
    }), local126("use", {
      attrs: {
        "xlink:href": "#gentle-wave",
        x: "48",
        y: "5",
        fill: "rgba(255,255,255,0.3)"
      }
    }), local126("use", {
      attrs: {
        "xlink:href": "#gentle-wave",
        x: "48",
        y: "7",
        fill: "#fff"
      }
    })])])])])]);
  }, [], false, null, "81de6cc2", null);
export default local21.exports;
