<template>
<div class="boxer" :style="styleVar">
  <div class="header">
    <div class="inner-header flex">
      <div class="box1">
        <div class="middle1">
          <div class="middle_left">
            <a-skeleton :loading="skeletonLoading" active="">
              <img style="width: 670px; height: 600px; object-fit: cover" :src="systemLoginBg"/>
            </a-skeleton>
          </div>
          <div class="middle_right">
            <div class="mr_box">
              <div>
                <div>
                  <a-skeleton :loading="skeletonLoading" active="">
                    <img style="width: 128px; height: 128px" :src="systemLogo" alt="logo"/>
                  </a-skeleton>
                </div>
                <h2>
                  {{ $t('loginPage.logonBtn') }}</h2>
                </div>
                <a-form :form="form" @submit="onSubmit">
                  <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                  </a-alert>
                  <a-form-item>
                    <a-input class="form-control" autocomplete="autocomplete" size="large" v-decorator="['name',{rules:[{required:true,message:$t('loginPage.logonUserTips'),whitespace:true}]}]">
                      <a-icon style="position: absolute; top: -5px; right: -15px; color: #13c2c2; font-size: 20px" type="user" slot="prefix">
                      </a-icon>
                    </a-input>
                  </a-form-item>
                  <a-form-item style="margin-bottom: 5px">
                    <a-input class="form-control" size="large" autocomplete="autocomplete" type="password" v-decorator="['password',{rules:[{required:true,message:$t('loginPage.logonPasswordTips'),whitespace:true}]}]">
                      <a-icon style="position: absolute; top: -5px; right: -15px; color: #13c2c2; font-size: 20px" type="lock" size="large" slot="prefix">
                      </a-icon>
                    </a-input>
                  </a-form-item>
                  <a-form-item style="margin-bottom: 5px">
                    <a-checkbox style="float: left" v-decorator="['autologin']">
                      {{ $t('loginPage.AutoLogin') }}</a-checkbox>
                    </a-form-item>
                    <a-form-item>
                      <a-button class="login" style="width: 100%; margin-top: 2px" :loading="logging" size="large" htmlType="submit" type="primary">
                        {{ $t('loginPage.logonBtn') }}</a-button>
                      </a-form-item>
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
                      </a-form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <svg class="waves" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto">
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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as request from "@/api/services/Request";
import * as menuStorage from "@/utils/modules/MenuStorage";
import * as vuexHelpers from "vuex";
import md5 from "js-md5";
import * as systemApi from "@/api/services/SystemApi";
const computedValue: any = md5;
export default defineLooseComponent({
  name: "Login",
  components: {},
  data: function(this: any) {
    return {
      logging: false,
      error: "",
      form: this.$form.createForm(this)
    };
  },
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["langList", "isMobile", "lang", "skeletonLoading"])), {}, {
    systemName: function(this: any) {
      return this.$store.state.setting.systemName;
    },
    systemLogo: function(this: any) {
      return this.$store.state.setting.SystemLogo;
    },
    systemLoginBg: function(this: any) {
      return this.$store.state.setting.systemLoginBg;
    },
    styleVar: function(this: any) {
      return {
        "--bgImage": "url('".concat(this.$store.state.setting.systemBg, "')")
      };
    }
  }),
  mounted: function(this: any) {},
  created: function(this: any) {
    this.isMobile && this.$router.push("/loginPhone");
    this.GetSystemCas();
    var cachedValue = localStorage.getItem("autologin"),
      cachedValueSecondary = localStorage.getItem("User"),
      cachedValueTertiary = localStorage.getItem("Password");
    cachedValue && cachedValueSecondary && cachedValueTertiary && this.autoLogin(cachedValueSecondary, cachedValueTertiary);
  },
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
            resolvedValue = computedValue.a(componentInstanceSecondary.form.getFieldValue("password")),
            getFieldValueValueSecondary = componentInstanceSecondary.form.getFieldValue("autologin");
          getFieldValueValueSecondary && (localStorage.setItem("autologin", getFieldValueValueSecondary), localStorage.setItem("User", getFieldValueValue), localStorage.setItem("Password", resolvedValue));
          userAuthApi.login(getFieldValueValue, resolvedValue).then(componentInstanceSecondary.afterLogin).catch(function(this: any) {
            currentValueTertiary.logging = false;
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
          selectedValueSecondary = rolesValue && rolesValue[0] ? rolesValue[0].id : "",
          hasBackendMenuValue = this.hasBackendMenu(userValue.Menu);
        if (this.setUser(userValue), this.setRoles(rolesValue), this.setPermissions(permissionsValue || []), this.setRoutesConfig(userValue.Menu), localStorage.setItem("LoginFrom", "/login"), menuStorage.saveMenuStorage(userValue.Menu), request.setAuthToken({
          token: dataValue.data.token,
          expireAt: dataValue.data.expireAt
        }), "Admin" === selectedValueSecondary) return request.clearAuthTokens(request.authModes.AUTH1), this.$router.push("/project"), void this.$message.success(this.$t("loginPage.logonSuccess"), 3);
        "Admin" !== selectedValueSecondary && userValue.ProjectUUID && request.setAuthToken({
          token: userValue.ProjectUUID
        }, request.authModes.AUTH1);
        hasBackendMenuValue ? this.$router.push(this.getFirstMenuPath(userValue.Menu)) : userValue.ProjectUUID ? this.$router.push("/UserDisplayList/" + userValue.Uuid) : "Operator" == selectedValueSecondary ? this.$router.push("/dashboard") : this.$router.push("/project");
        this.$message.success(this.$t("loginPage.logonSuccess"), 3);
      } else this.$message.error(this.$t("loginPage.logonFailed"), 3);
    },
    GetSystemCas: function(this: any) {
      var componentInstanceTertiary = this;
      systemApi.getSystemParams().then(function(this: any, responseSecondary?: any) {
        if (request.hasAuthToken() && null != responseSecondary.data.list.UserData) {
          var userDataValue = responseSecondary.data.list.UserData,
            userValueSecondary = userDataValue.user,
            rolesValueSecondary = userDataValue.roles,
            permissionsValueSecondary = userDataValue.permissions;
          if (componentInstanceTertiary.setUser(userValueSecondary), componentInstanceTertiary.setRoles(rolesValueSecondary), componentInstanceTertiary.setPermissions(permissionsValueSecondary || []), componentInstanceTertiary.setRoutesConfig(userValueSecondary.Menu), menuStorage.saveMenuStorage(userValueSecondary.Menu), "Admin" == rolesValueSecondary[0].id) return request.clearAuthTokens(request.authModes.AUTH1), void componentInstanceTertiary.$router.push("/project");
          "Admin" != rolesValueSecondary[0].id && userValueSecondary.ProjectUUID && request.setAuthToken({
            token: userValueSecondary.ProjectUUID
          }, request.authModes.AUTH1);
        }
      }).catch(function(this: any, rowValue?: any) {});
    }
  })
});
</script>
<style src="@/styles/views/auth/Login.css"></style>
