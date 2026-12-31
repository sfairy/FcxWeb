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

<script>import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import CommonLayoutComponent from "@/components/common/CommonLayout.vue";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as request from "@/api/services/Request";
import * as vuexHelpers from "vuex";
import md5 from "js-md5";
import * as menuStorage from "@/utils/modules/MenuStorage";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
const computedValue = md5;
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
        cachedValueSecondary = localStorage.getItem("phonePassword");
      cachedValue && cachedValueSecondary && this.autoLogin(cachedValue, cachedValueSecondary);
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
        currentValueSecondary = currentValue;
      userAuthApi.login(localValue, currentValueSecondary).then(this.afterLogin).catch(function () {
        componentInstance.logging = false;
        componentInstance.$message.error(componentInstance.$t("loginPage.serverError"), 3);
      });
    },
    onSubmit: function (event) {
      var componentInstanceSecondary = this;
      event.preventDefault();
      this.form.validateFields(function (entryValue) {
        if (!entryValue) {
          componentInstanceSecondary.logging = true;
          var currentValueTertiary = componentInstanceSecondary,
            getFieldValueValue = componentInstanceSecondary.form.getFieldValue("name"),
            resolvedValue = computedValue.a(componentInstanceSecondary.form.getFieldValue("password"));
          localStorage.setItem("phoneUser", getFieldValueValue);
          localStorage.setItem("phonePassword", resolvedValue);
          userAuthApi.login(getFieldValueValue, resolvedValue).then(componentInstanceSecondary.afterLogin).catch(function () {
            currentValueTertiary.logging = false;
            localStorage.removeItem("phoneUser");
            localStorage.removeItem("phonePassword");
            currentValueTertiary.$message.error(currentValueTertiary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    hasBackendMenu: function (optionValue) {
      if (!Array.isArray(optionValue)) return false;
      var handleAction = function (someValue) {
        return !!Array.isArray(someValue) && someValue.some(function (entryItem) {
          return !(!entryItem || !entryItem.router) && ("root" !== entryItem.router && "Application" !== entryItem.router || handleAction(entryItem.children));
        });
      };
      return handleAction(optionValue);
    },
    getFirstMenuPath: function (inputValue) {
      var handleActionSecondary = function (resultValue, cellValue) {
        if (!Array.isArray(resultValue)) return "";
        var currentValueQuaternary,
          computedValueSecondary = createForOfIteratorHelper(resultValue);
        try {
          for (computedValueSecondary.s(); !(currentValueQuaternary = computedValueSecondary.n()).done;) {
            var fieldValue = currentValueQuaternary.value;
            if (fieldValue && fieldValue.router) {
              var selectedValue = "root" === fieldValue.router ? "" : "".concat(cellValue, "/").concat(fieldValue.router);
              if ("root" !== fieldValue.router) return selectedValue;
              var computedValueTertiary = handleActionSecondary(fieldValue.children, selectedValue);
              if (computedValueTertiary) return computedValueTertiary;
            }
          }
        } catch (currentValueQuinary) {
          computedValueSecondary.e(currentValueQuinary);
        } finally {
          computedValueSecondary.f();
        }
        return "";
      };
      return handleActionSecondary(inputValue, "") || "/dashboard";
    },
    afterLogin: function (response) {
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
};</script>
<style>
/* 反编译自原项目编译样式 chunk-a0afa286.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-63c094a6 0.4s linear infinite;
  animation: nprogress-spinner-63c094a6 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-63c094a6 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-63c094a6 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.common-layout {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  height: 100vh;
  overflow: auto;
  background-color: #f0f2f5;
  background-image: url(https://gw.alipayobjects.com/zos/rmsportal/TVYTbAXWheQpRcWDaDMu.svg);
  background-repeat: no-repeat;
  background-position-x: center;
  background-position-y: 110px;
  background-size: 100%;
}
.common-layout .content {
  padding: 32px 0;
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
}
@media (min-width: 768px) {
  .common-layout .content {
    padding: 112px 0 24px;
  }
}
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-62cb8f58 0.4s linear infinite;
  animation: nprogress-spinner-62cb8f58 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-62cb8f58 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-62cb8f58 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.common-layout .top {
  text-align: center;
}
.common-layout .top .header {
  height: 44px;
  line-height: 44px;
}
.common-layout .top .header a {
  text-decoration: none;
}
.common-layout .top .header .logo {
  height: 44px;
  vertical-align: top;
  margin-right: 16px;
}
.common-layout .top .header .title {
  font-size: 33px;
  color: rgba(0, 0, 0, 0.85);
  font-family: Myriad Pro, Helvetica Neue, Arial, Helvetica, sans-serif;
  font-weight: 600;
  position: relative;
  top: 2px;
}
.common-layout .top .desc {
  font-size: 14px;
  color: rgba(0, 0, 0, 0.45);
  margin-top: 12px;
  margin-bottom: 40px;
}
.common-layout .login {
  width: 368px;
  margin: 0 auto;
}
@media screen and (max-width: 576px) {
  .common-layout .login {
    width: 95%;
  }
}
@media screen and (max-width: 320px) {
  .common-layout .login .captcha-button {
    font-size: 14px;
  }
}
.common-layout .login .icon {
  font-size: 24px;
  color: rgba(0, 0, 0, 0.45);
  margin-left: 16px;
  vertical-align: middle;
  cursor: pointer;
  -webkit-transition: color 0.3s;
  transition: color 0.3s;
}
.common-layout .login .icon:hover {
  color: #13c2c2;
}
</style>
