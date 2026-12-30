<template>
<common-layout>
  <div class="top">
    <div class="header">
      <img alt="logo" :src="systemLogo" class="logo"/>
    </div>
  </div>
  <div class="login">
    <a-form :form="form" @submit="onSubmit">
      <a-tabs size="large" :tabBarStyle="{textAlign:&quot;center&quot;}" style="padding: 0 2px">
        <a-tab-pane key="1" :tab="$t(&quot;loginPage.loginTab&quot;)">
          <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
          </a-alert>
          <a-form-item>
            <a-input autocomplete="autocomplete" size="large" v-decorator="[&quot;name&quot;,{rules:[{required:true,message:$t(&quot;loginPage.logonUserTips&quot;),whitespace:true}]}]" class="form-control">
              <a-icon slot="prefix" type="user" style="position: absolute; right: -15px; color: #13c2c2; font-size: 20px">
              </a-icon>
            </a-input>
          </a-form-item>
          <a-form-item>
            <a-input size="large" autocomplete="autocomplete" type="password" v-decorator="[&quot;password&quot;,{rules:[{required:true,message:$t(&quot;loginPage.logonPasswordTips&quot;),whitespace:true}]}]" class="form-control">
              <a-icon slot="prefix" type="lock" size="large" style="position: absolute; right: -15px; color: #13c2c2; font-size: 20px">
              </a-icon>
            </a-input>
          </a-form-item>
        </a-tab-pane>
      </a-tabs>
      <a-form-item>
        <a-button :loading="logging" size="large" htmlType="submit" type="primary" class="login" style="width: 100%; margin-top: 2px">
          {{ $t("loginPage.logonBtn") }}</a-button>
        </a-form-item>
      </a-form>
      <div>
        <a-breadcrumb>
        </a-breadcrumb>
      </div>
    </div>
  </common-layout>
</template>

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_28 from "@/utils/modules/b85c.js";
import * as module_29 from "@/constants/modules/5530.js";
import * as module_30 from "@/constants/modules/comp_d808.js";
import * as module_31 from "@/constants/modules/93d6.js";
import * as module_32 from "@/api/services/b775.js";
import * as module_33 from "@/constants/modules/2f62.js";
import * as module_34 from "@/constants/modules/8237.js";
import * as module_36 from "@/utils/modules/89a5.js";
import * as module_38 from "@/utils/modules/2877.js";
import * as __inline_d808 from "@/constants/modules/d808.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_7ffe from "@/constants/modules/7ffe.js";
const local35 = __interopDefault(module_34);
export default {
  name: "Login",
  components: {
    CommonLayout: module_30.a
  },
  data: function () {
    return {
      logging: false,
      error: "",
      form: this.$form.createForm(this)
    };
  },
  created: function () {
    if (this.isMobile) {
      var local55 = localStorage.getItem("phoneUser"),
        local56 = localStorage.getItem("phonePassword");
      local55 && local56 && this.autoLogin(local55, local56);
    } else this.$router.push("/login");
  },
  computed: module_29.a(module_29.a({}, module_33.e("setting", ["langList", "isMobile", "lang"])), {}, {
    systemName: function () {
      return this.$store.state.setting.systemName;
    },
    systemLogo: function () {
      return this.$store.state.setting.SystemLogo;
    }
  }),
  methods: module_29.a(module_29.a(module_29.a({}, module_33.d("setting", ["setLang"])), module_33.d("account", ["setUser", "setPermissions", "setRoles", "setRoutesConfig"])), {}, {
    autoLogin: function (param59, param60) {
      var vm61 = this,
        local62 = param59,
        local63 = param60;
      module_31.m(local62, local63).then(this.afterLogin).catch(function () {
        vm61.logging = false;
        vm61.$message.error(vm61.$t("loginPage.serverError"), 3);
      });
    },
    onSubmit: function (param69) {
      var vm70 = this;
      param69.preventDefault();
      this.form.validateFields(function (param73) {
        if (!param73) {
          vm70.logging = true;
          var local74 = vm70,
            local75 = vm70.form.getFieldValue("name"),
            local76 = local35()(vm70.form.getFieldValue("password"));
          localStorage.setItem("phoneUser", local75);
          localStorage.setItem("phonePassword", local76);
          module_31.m(local75, local76).then(vm70.afterLogin).catch(function () {
            local74.logging = false;
            localStorage.removeItem("phoneUser");
            localStorage.removeItem("phonePassword");
            local74.$message.error(local74.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    hasBackendMenu: function (param81) {
      if (!Array.isArray(param81)) return false;
      var handler82 = function (param85) {
        return !!Array.isArray(param85) && param85.some(function (param87) {
          return !(!param87 || !param87.router) && ("root" !== param87.router && "Application" !== param87.router || handler82(param87.children));
        });
      };
      return handler82(param81);
    },
    getFirstMenuPath: function (param89) {
      var handler90 = function (param93, param94) {
        if (!Array.isArray(param93)) return "";
        var local95,
          local96 = module_28.a(param93);
        try {
          for (local96.s(); !(local95 = local96.n()).done;) {
            var local97 = local95.value;
            if (local97 && local97.router) {
              var local98 = "root" === local97.router ? "" : "".concat(param94, "/").concat(local97.router);
              if ("root" !== local97.router) return local98;
              var local99 = handler90(local97.children, local98);
              if (local99) return local99;
            }
          }
        } catch (local107) {
          local96.e(local107);
        } finally {
          local96.f();
        }
        return "";
      };
      return handler90(param89, "") || "/dashboard";
    },
    afterLogin: function (param109) {
      this.logging = false;
      var local110 = param109.data;
      if (local110.code == 1000) {
        var local111 = local110.data,
          local112 = local111.user,
          local113 = local111.roles,
          local114 = local111.permissions,
          local115 = this.hasBackendMenu(local112.Menu);
        this.setUser(local112);
        this.setRoles(local113);
        this.setPermissions(local114 || []);
        this.setRoutesConfig(local112.Menu);
        module_36.d(local112.Menu);
        module_32.h({
          token: local110.data.token,
          expireAt: local110.data.expireAt
        });
        local112.ProjectUUID ? (module_32.h({
          token: local112.ProjectUUID
        }, module_32.a.AUTH1), local115 ? this.$router.push(this.getFirstMenuPath(local112.Menu)) : this.$router.push("/UserDisplayList/" + local112.Uuid), this.$message.success(this.$t("loginPage.logonSuccess"), 3)) : (localStorage.removeItem("phoneUser"), localStorage.removeItem("phonePassword"), this.$message.error(this.$t("loginPage.userLoginTips"), 3));
      } else {
        localStorage.removeItem("phoneUser");
        localStorage.removeItem("phonePassword");
        this.$message.error(this.$t("loginPage.logonFailed"), 3);
      }
    }
  })
};</script>
<style src="@/styles/chunks/chunk-a0afa286.css"></style>
