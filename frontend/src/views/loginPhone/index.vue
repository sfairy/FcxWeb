<template>
<common-layout>
  <div class="top">
    <div class="header">
      <img alt="logo" :src="systemLogo" class="logo"/>
    </div>
  </div>
  <div class="login">
    <a-form :form="form" @submit="onSubmit">
      <a-tabs size="large" :tabBarStyle="{textAlign:'center'}" style="padding: 0 2px">
        <a-tab-pane key="1" :tab="$t('loginPage.loginTab')">
          <a-alert type="error" :closable="true" :message="error" showIcon="" v-show="error" style="margin-bottom: 24px">
          </a-alert>
          <a-form-item>
            <a-input autocomplete="autocomplete" size="large" v-decorator="['name',{rules:[{required:true,message:$t('loginPage.logonUserTips'),whitespace:true}]}]" class="form-control">
              <a-icon slot="prefix" type="user" style="position: absolute; right: -15px; color: #13c2c2; font-size: 20px">
              </a-icon>
            </a-input>
          </a-form-item>
          <a-form-item>
            <a-input size="large" autocomplete="autocomplete" type="password" v-decorator="['password',{rules:[{required:true,message:$t('loginPage.logonPasswordTips'),whitespace:true}]}]" class="form-control">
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

<script>import { interopDefault } from "@/utils/runtime.js";
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import CommonLayoutComponent from "@/components/common/CommonLayout.vue";
import * as userAuthApi from "@/api/services/userAuthApi.js";
import * as request from "@/api/services/request.js";
import * as vuexHelpers from "@/constants/modules/vuexHelpers.js";
import * as md5 from "@/constants/modules/md5.js";
import * as menuStorage from "@/utils/modules/menuStorage.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = interopDefault(md5);
export default {
  name: "Login",
  components: {
    CommonLayout: CommonLayoutComponent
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
      var cachedValue = localStorage.getItem("phoneUser"),
        cachedValue2 = localStorage.getItem("phonePassword");
      cachedValue && cachedValue2 && this.autoLogin(cachedValue, cachedValue2);
    } else this.$router.push("/login");
  },
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["langList", "isMobile", "lang"])), {}, {
    systemName: function () {
      return this.$store.state.setting.systemName;
    },
    systemLogo: function () {
      return this.$store.state.setting.SystemLogo;
    }
  }),
  methods: extendsHelper(extendsHelper(extendsHelper({}, vuexHelpers.mapActions("setting", ["setLang"])), vuexHelpers.mapActions("account", ["setUser", "setPermissions", "setRoles", "setRoutesConfig"])), {}, {
    autoLogin: function (itemValue, currentValue) {
      var componentInstance = this,
        localValue = itemValue,
        localValue2 = currentValue;
      userAuthApi.login(localValue, localValue2).then(this.afterLogin).catch(function () {
        componentInstance.logging = false;
        componentInstance.$message.error(componentInstance.$t("loginPage.serverError"), 3);
      });
    },
    onSubmit: function (event) {
      var componentInstance2 = this;
      event.preventDefault();
      this.form.validateFields(function (entryValue) {
        if (!entryValue) {
          componentInstance2.logging = true;
          var localValue3 = componentInstance2,
            getFieldValueValue = componentInstance2.form.getFieldValue("name"),
            resolvedValue = computedValue.a(componentInstance2.form.getFieldValue("password"));
          localStorage.setItem("phoneUser", getFieldValueValue);
          localStorage.setItem("phonePassword", resolvedValue);
          userAuthApi.login(getFieldValueValue, resolvedValue).then(componentInstance2.afterLogin).catch(function () {
            localValue3.logging = false;
            localStorage.removeItem("phoneUser");
            localStorage.removeItem("phonePassword");
            localValue3.$message.error(localValue3.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    hasBackendMenu: function (optionValue) {
      if (!Array.isArray(optionValue)) return false;
      var handleAction = function (someValue) {
        return !!Array.isArray(someValue) && someValue.some(function (item) {
          return !(!item || !item.router) && ("root" !== item.router && "Application" !== item.router || handleAction(item.children));
        });
      };
      return handleAction(optionValue);
    },
    getFirstMenuPath: function (inputValue) {
      var handleAction2 = function (resultValue, cellValue) {
        if (!Array.isArray(resultValue)) return "";
        var localValue4,
          computedValue2 = createForOfIteratorHelper(resultValue);
        try {
          for (computedValue2.s(); !(localValue4 = computedValue2.n()).done;) {
            var fieldValue = localValue4.value;
            if (fieldValue && fieldValue.router) {
              var selectedValue = "root" === fieldValue.router ? "" : "".concat(cellValue, "/").concat(fieldValue.router);
              if ("root" !== fieldValue.router) return selectedValue;
              var computedValue3 = handleAction2(fieldValue.children, selectedValue);
              if (computedValue3) return computedValue3;
            }
          }
        } catch (localValue5) {
          computedValue2.e(localValue5);
        } finally {
          computedValue2.f();
        }
        return "";
      };
      return handleAction2(inputValue, "") || "/dashboard";
    },
    afterLogin: function (response) {
      this.logging = false;
      var dataValue = response.data;
      if (dataValue.code == 1000) {
        var dataValue2 = dataValue.data,
          userValue = dataValue2.user,
          rolesValue = dataValue2.roles,
          permissionsValue = dataValue2.permissions,
          hasBackendMenuValue = this.hasBackendMenu(userValue.Menu);
        this.setUser(userValue);
        this.setRoles(rolesValue);
        this.setPermissions(permissionsValue || []);
        this.setRoutesConfig(userValue.Menu);
        menuStorage.saveMenuStorage(userValue.Menu);
        request.setAuthToken({
          token: dataValue.data.token,
          expireAt: dataValue.data.expireAt
        });
        userValue.ProjectUUID ? (request.setAuthToken({
          token: userValue.ProjectUUID
        }, request.authModes.AUTH1), hasBackendMenuValue ? this.$router.push(this.getFirstMenuPath(userValue.Menu)) : this.$router.push("/UserDisplayList/" + userValue.Uuid), this.$message.success(this.$t("loginPage.logonSuccess"), 3)) : (localStorage.removeItem("phoneUser"), localStorage.removeItem("phonePassword"), this.$message.error(this.$t("loginPage.userLoginTips"), 3));
      } else {
        localStorage.removeItem("phoneUser");
        localStorage.removeItem("phonePassword");
        this.$message.error(this.$t("loginPage.logonFailed"), 3);
      }
    }
  })
};</script>
<style src="@/styles/chunks/chunk-a0afa286.css"></style>
