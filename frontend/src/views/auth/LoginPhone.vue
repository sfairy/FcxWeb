<template>
<common-layout>
  <div class="top">
    <div class="header">
      <img class="logo" alt="logo" :src="systemLogo"/>
    </div>
  </div>
  <div class="login">
    <a-form :form="form" @submit="onSubmit">
      <a-tabs style="padding: 0 2px" size="large" :tabBarStyle="{textAlign:'center'}">
        <a-tab-pane :tab="$t('loginPage.loginTab')" key="1">
          <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
          </a-alert>
          <a-form-item>
            <a-input class="form-control" autocomplete="autocomplete" size="large" v-decorator="['name',{rules:[{required:true,message:$t('loginPage.logonUserTips'),whitespace:true}]}]">
              <a-icon style="position: absolute; right: -15px; color: #13c2c2; font-size: 20px" type="user" slot="prefix">
              </a-icon>
            </a-input>
          </a-form-item>
          <a-form-item>
            <a-input class="form-control" size="large" autocomplete="autocomplete" type="password" v-decorator="['password',{rules:[{required:true,message:$t('loginPage.logonPasswordTips'),whitespace:true}]}]">
              <a-icon style="position: absolute; right: -15px; color: #13c2c2; font-size: 20px" type="lock" size="large" slot="prefix">
              </a-icon>
            </a-input>
          </a-form-item>
        </a-tab-pane>
      </a-tabs>
      <a-form-item>
        <a-button class="login" style="width: 100%; margin-top: 2px" :loading="logging" size="large" htmlType="submit" type="primary">
          {{ $t('loginPage.logonBtn') }}</a-button>
        </a-form-item>
      </a-form>
      <div>
        <a-breadcrumb>
          <template v-for="item in langList">
            <a-breadcrumb-item :key="item.key">
              <a @click="setLang(item.key)">
                {{ item.name }}</a>
              </a-breadcrumb-item>
            </template>
          </a-breadcrumb>
        </div>
      </div>
    </common-layout>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import CommonLayoutComponent from "@/components/common/CommonLayout.vue";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as request from "@/api/services/Request";
import * as vuexHelpers from "vuex";
import md5 from "js-md5";
import * as menuStorage from "@/utils/modules/MenuStorage";
const computedValue: any = md5;
export default defineLooseComponent({
  name: "Login",
  components: {
    CommonLayout: CommonLayoutComponent
  },
  data: function(this: any) {
    return {
      logging: false,
      error: "",
      form: this.$form.createForm(this)
    };
  },
  created: function(this: any) {
    if (this.isMobile) {
      var cachedValue = localStorage.getItem("phoneUser"),
        cachedValueSecondary = localStorage.getItem("phonePassword");
      cachedValue && cachedValueSecondary && this.autoLogin(cachedValue, cachedValueSecondary);
    } else this.$router.push("/login");
  },
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["langList", "isMobile", "lang"])), {}, {
    systemName: function(this: any) {
      return this.$store.state.setting.systemName;
    },
    systemLogo: function(this: any) {
      return this.$store.state.setting.SystemLogo;
    }
  }),
  methods: extendsHelper(extendsHelper(extendsHelper({}, vuexHelpers.mapActions("setting", ["setLang"])), vuexHelpers.mapActions("account", ["setUser", "setPermissions", "setRoles", "setRoutesConfig"])), {}, {
    autoLogin: function(this: any, itemValue?: any, currentValue?: any) {
      var componentInstance = this,
        localValue = itemValue,
        currentValueSecondary = currentValue;
      userAuthApi.login(localValue, currentValueSecondary).then(this.afterLogin).catch(function(this: any) {
        componentInstance.logging = false;
        componentInstance.$message.error(componentInstance.$t("loginPage.serverError"), 3);
      });
    },
    onSubmit: function(this: any, event?: any) {
      var componentInstanceSecondary = this;
      event.preventDefault();
      this.form.validateFields(function(this: any, entryValue?: any) {
        if (!entryValue) {
          componentInstanceSecondary.logging = true;
          var currentValueTertiary = componentInstanceSecondary,
            getFieldValueValue = componentInstanceSecondary.form.getFieldValue("name"),
            resolvedValue = computedValue.a(componentInstanceSecondary.form.getFieldValue("password"));
          localStorage.setItem("phoneUser", getFieldValueValue);
          localStorage.setItem("phonePassword", resolvedValue);
          userAuthApi.login(getFieldValueValue, resolvedValue).then(componentInstanceSecondary.afterLogin).catch(function(this: any) {
            currentValueTertiary.logging = false;
            localStorage.removeItem("phoneUser");
            localStorage.removeItem("phonePassword");
            currentValueTertiary.$message.error(currentValueTertiary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    hasBackendMenu: function(this: any, optionValue?: any) {
      if (!Array.isArray(optionValue)) return false;
      var handleAction = function(this: any, someValue?: any): any {
        return !!Array.isArray(someValue) && someValue.some(function(this: any, entryItem?: any) {
          return !(!entryItem || !entryItem.router) && ("root" !== entryItem.router && "Application" !== entryItem.router || handleAction(entryItem.children));
        });
      };
      return handleAction(optionValue);
    },
    getFirstMenuPath: function(this: any, inputValue?: any) {
      var handleActionSecondary = function(this: any, resultValue?: any, cellValue?: any): any {
        if (!Array.isArray(resultValue)) return "";
        var currentValueQuaternary: any,
          computedValueSecondary = createForOfIteratorHelper(resultValue);
        try {
          for (computedValueSecondary.s(); !(currentValueQuaternary = computedValueSecondary.n()).done;) {
            var fieldValue = currentValueQuaternary.value;
            if (fieldValue && fieldValue.router) {
              var selectedValue = "root" === fieldValue.router ? "" : "".concat(cellValue, "/").concat(fieldValue.router);
              if ("root" !== fieldValue.router) return selectedValue;
              var computedValueTertiary: any = handleActionSecondary(fieldValue.children, selectedValue);
              if (computedValueTertiary) return computedValueTertiary;
            }
          }
        } catch (currentValueQuinary: any) {
          computedValueSecondary.e(currentValueQuinary);
        } finally {
          computedValueSecondary.f();
        }
        return "";
      };
      return handleActionSecondary(inputValue, "") || "/dashboard";
    },
    afterLogin: function(this: any, response?: any) {
      this.logging = false;
      var dataValue = response.data;
      if (dataValue.code == 1000) {
        var dataValueSecondary = dataValue.data,
          userValue = dataValueSecondary.user,
          rolesValue = dataValueSecondary.roles,
          permissionsValue = dataValueSecondary.permissions,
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
});
</script>
<style src="@/styles/views/auth/LoginPhone.css"></style>
