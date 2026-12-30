<template>
<div :style="styleVar" class="boxer">
  <div class="header">
    <div class="inner-header flex">
      <div class="box1">
        <div class="middle1">
          <div class="middle_left">
            <a-skeleton :loading="skeletonLoading" active="">
              <img :src="systemLoginBg" style="width: 670px; height: 600px; object-fit: cover"/>
            </a-skeleton>
          </div>
          <div class="middle_right">
            <div class="mr_box">
              <div>
                <div>
                  <a-skeleton :loading="skeletonLoading" active="">
                    <img :src="systemLogo" alt="logo" style="width: 128px; height: 128px"/>
                  </a-skeleton>
                </div>
                <h2>
                  {{ $t("loginPage.logonBtn")+" " }}</h2>
                </div>
                <a-form :form="form" @submit="onSubmit">
                  <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
                  </a-alert>
                  <a-form-item>
                    <a-input autocomplete="autocomplete" size="large" v-decorator="[&quot;name&quot;,{rules:[{required:true,message:$t(&quot;loginPage.logonUserTips&quot;),whitespace:true}]}]" class="form-control">
                      <a-icon slot="prefix" type="user" style="position: absolute; top: -5px; right: -15px; color: #13c2c2; font-size: 20px">
                      </a-icon>
                    </a-input>
                  </a-form-item>
                  <a-form-item style="margin-bottom: 5px">
                    <a-input size="large" autocomplete="autocomplete" type="password" v-decorator="[&quot;password&quot;,{rules:[{required:true,message:$t(&quot;loginPage.logonPasswordTips&quot;),whitespace:true}]}]" class="form-control">
                      <a-icon slot="prefix" type="lock" size="large" style="position: absolute; top: -5px; right: -15px; color: #13c2c2; font-size: 20px">
                      </a-icon>
                    </a-input>
                  </a-form-item>
                  <a-form-item style="margin-bottom: 5px">
                    <a-checkbox v-decorator="[&quot;autologin&quot;]" style="float: left">
                      {{ $t("loginPage.AutoLogin") }}</a-checkbox>
                    </a-form-item>
                    <a-form-item>
                      <a-button :loading="logging" size="large" htmlType="submit" type="primary" class="login" style="width: 100%; margin-top: 2px">
                        {{ $t("loginPage.logonBtn") }}</a-button>
                      </a-form-item>
                      <div>
                        <a-breadcrumb>
                        </a-breadcrumb>
                      </div>
                    </a-form>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto" class="waves">
              <defs>
                <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z">
                </path>
              </defs>
              <g class="parallax">
                <use xlink:href="#gentle-wave" x="48" y="0" fill="rgba(255,255,255,0.7">
                </use>
                <use xlink:href="#gentle-wave" x="48" y="3" fill="rgba(255,255,255,0.5)">
                </use>
                <use xlink:href="#gentle-wave" x="48" y="5" fill="rgba(255,255,255,0.3)">
                </use>
                <use xlink:href="#gentle-wave" x="48" y="7" fill="#fff">
                </use>
              </g>
            </svg>
          </div>
        </div>
      </div>
</template>

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_10 from "@/utils/modules/b85c.js";
import * as module_11 from "@/constants/modules/5530.js";
import * as module_12 from "@/constants/modules/93d6.js";
import * as module_13 from "@/api/services/b775.js";
import * as module_14 from "@/utils/modules/89a5.js";
import * as module_15 from "@/constants/modules/2f62.js";
import * as module_16 from "@/constants/modules/8237.js";
import * as module_18 from "@/constants/modules/1d40.js";
import * as module_20 from "@/utils/modules/2877.js";
import * as __inline_d808 from "@/constants/modules/d808.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_b317 from "@/constants/modules/b317.js";
const local17 = __interopDefault(module_16);
export default {
  name: "Login",
  components: {},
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
};</script>
<style src="@/styles/chunks/chunk-57afff20.css"></style>
