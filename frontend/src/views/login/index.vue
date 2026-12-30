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
                    <a-input autocomplete="autocomplete" size="large" v-decorator="['name',{rules:[{required:true,message:$t('loginPage.logonUserTips'),whitespace:true}]}]" class="form-control">
                      <a-icon slot="prefix" type="user" style="position: absolute; top: -5px; right: -15px; color: #13c2c2; font-size: 20px">
                      </a-icon>
                    </a-input>
                  </a-form-item>
                  <a-form-item style="margin-bottom: 5px">
                    <a-input size="large" autocomplete="autocomplete" type="password" v-decorator="['password',{rules:[{required:true,message:$t('loginPage.logonPasswordTips'),whitespace:true}]}]" class="form-control">
                      <a-icon slot="prefix" type="lock" size="large" style="position: absolute; top: -5px; right: -15px; color: #13c2c2; font-size: 20px">
                      </a-icon>
                    </a-input>
                  </a-form-item>
                  <a-form-item style="margin-bottom: 5px">
                    <a-checkbox v-decorator="['autologin']" style="float: left">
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

<script>import { interopDefault } from "@/utils/runtime.js";
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as userAuthApi from "@/api/services/userAuthApi.js";
import * as request from "@/api/services/request.js";
import * as menuStorage from "@/utils/modules/menuStorage.js";
import * as vuexHelpers from "@/constants/modules/vuexHelpers.js";
import * as md5 from "@/constants/modules/md5.js";
import * as systemApi from "@/api/services/systemApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = interopDefault(md5);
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
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["langList", "isMobile", "lang", "skeletonLoading"])), {}, {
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
    var cachedValue = localStorage.getItem("autologin"),
      cachedValue2 = localStorage.getItem("User"),
      cachedValue3 = localStorage.getItem("Password");
    cachedValue && cachedValue2 && cachedValue3 && this.autoLogin(cachedValue2, cachedValue3);
  },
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
            resolvedValue = computedValue.a(componentInstance2.form.getFieldValue("password")),
            getFieldValueValue2 = componentInstance2.form.getFieldValue("autologin");
          getFieldValueValue2 && (localStorage.setItem("autologin", getFieldValueValue2), localStorage.setItem("User", getFieldValueValue), localStorage.setItem("Password", resolvedValue));
          userAuthApi.login(getFieldValueValue, resolvedValue).then(componentInstance2.afterLogin).catch(function () {
            localValue3.logging = false;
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
          selectedValue2 = rolesValue && rolesValue[0] ? rolesValue[0].id : "",
          hasBackendMenuValue = this.hasBackendMenu(userValue.Menu);
        if (this.setUser(userValue), this.setRoles(rolesValue), this.setPermissions(permissionsValue || []), this.setRoutesConfig(userValue.Menu), localStorage.setItem("LoginFrom", "/login"), menuStorage.saveMenuStorage(userValue.Menu), request.setAuthToken({
          token: dataValue.data.token,
          expireAt: dataValue.data.expireAt
        }), "Admin" === selectedValue2) return request.clearAuthTokens(request.authModes.AUTH1), this.$router.push("/project"), void this.$message.success(this.$t("loginPage.logonSuccess"), 3);
        "Admin" !== selectedValue2 && userValue.ProjectUUID && request.setAuthToken({
          token: userValue.ProjectUUID
        }, request.authModes.AUTH1);
        hasBackendMenuValue ? this.$router.push(this.getFirstMenuPath(userValue.Menu)) : userValue.ProjectUUID ? this.$router.push("/UserDisplayList/" + userValue.Uuid) : "Operator" == selectedValue2 ? this.$router.push("/dashboard") : this.$router.push("/project");
        this.$message.success(this.$t("loginPage.logonSuccess"), 3);
      } else this.$message.error(this.$t("loginPage.logonFailed"), 3);
    },
    GetSystemCas: function () {
      var componentInstance3 = this;
      systemApi.getSystemParams().then(function (response2) {
        if (request.hasAuthToken() && null != response2.data.list.UserData) {
          var userDataValue = response2.data.list.UserData,
            userValue2 = userDataValue.user,
            rolesValue2 = userDataValue.roles,
            permissionsValue2 = userDataValue.permissions;
          if (componentInstance3.setUser(userValue2), componentInstance3.setRoles(rolesValue2), componentInstance3.setPermissions(permissionsValue2 || []), componentInstance3.setRoutesConfig(userValue2.Menu), menuStorage.saveMenuStorage(userValue2.Menu), "Admin" == rolesValue2[0].id) return request.clearAuthTokens(request.authModes.AUTH1), void componentInstance3.$router.push("/project");
          "Admin" != rolesValue2[0].id && userValue2.ProjectUUID && request.setAuthToken({
            token: userValue2.ProjectUUID
          }, request.authModes.AUTH1);
        }
      }).catch(function (rowValue) {});
    }
  })
};</script>
<style src="@/styles/chunks/chunk-57afff20.css"></style>
