<template>
<div class="page-header-index-wide">
  <a-card :style="{height:'100%'}" :bordered="false" :bodyStyle="{padding:'16px 0',height:'100%'}">
    <div :class="{mobile:isMobile}" class="account-settings-info-main">
      <div class="account-settings-info-left">
        <a-menu :class="['avatar-menu']" :style="{border:'0',width:isMobile?'560px':'auto'}" :mode="isMobile?'horizontal':'inline'" :selectedKeys="selectedKeys" type="inner">
          <a-menu-item key="/account/settings/basic" :class="'basic'==openKeys?'ant-menu-item ant-menu-item-selected':''" @click="(clickEvent) => (onOpenChange('basic'))">
            {{ " "+$t("account.settings.menuMap.basic")+" " }}</a-menu-item>
            <a-menu-item key="/account/settings/security" :class="'security'==openKeys?'ant-menu-item ant-menu-item-selected':''" @click="(clickEvent2) => (onOpenChange('security'))">
              {{ " "+$t("account.settings.menuMap.security")+" " }}</a-menu-item>
              <template v-if="isAdmin">
                <a-menu-item key="/account/settings/device" :class="'device'==openKeys?'ant-menu-item ant-menu-item-selected':''" @click="(clickEvent3) => (onOpenChange('device'))">
                  设备安全</a-menu-item>
                </template>
                <template v-else>
                </template>
              </a-menu>
            </div>
            <div class="account-settings-info-right">
              <template v-if="'basic'==openKeys">
                <basic-setting>
                </basic-setting>
              </template>
              <template v-else>
              </template>
              <template v-if="'security'==openKeys">
                <security-setting>
                </security-setting>
              </template>
              <template v-else>
              </template>
              <template v-if="'device'==openKeys">
                <device-security>
                </device-security>
              </template>
              <template v-else>
              </template>
            </div>
          </div>
        </a-card>
      </div>
</template>

<script>import extendsHelper from "@babel/runtime/helpers/esm/extends";
import cookie from "js-cookie";
import * as routes from "@/constants/routes.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
import * as userAuthApi from "@/api/services/userAuthApi.js";
import * as vuexHelpers from "vuex";
import * as request from "@/api/services/request.js";
import md5 from "js-md5";
import * as passwordPolicy from "@/utils/modules/passwordPolicy.js";
import * as vueCropperModule from "@/mixins/vueCropper.js";
import i18nModule from "@/locales";
const computedValue = cookie;
const computedValue2 = md5;
var componentsRecord = {
    components: {
      VueCropper: vueCropperModule.VueCropper
    },
    i18n: i18nModule,
    data: function () {
      return {
        visible: false,
        id: null,
        confirmLoading: false,
        fileList: [],
        uploading: false,
        uploadUrl: routes.UPLOADUSERAVATAR,
        fileName: "",
        isMobile: false,
        options: {
          img: "",
          autoCrop: true,
          autoCropWidth: 200,
          autoCropHeight: 200,
          fixedBox: true
        },
        previews: {}
      };
    },
    methods: {
      edit: function (itemValue) {
        this.visible = true;
        this.id = itemValue;
      },
      close: function () {
        this.id = null;
        this.visible = false;
      },
      cancelHandel: function () {
        this.close();
      },
      changeScale: function (currentValue) {
        currentValue = currentValue || 1;
        this.$refs.cropper.changeScale(currentValue);
      },
      rotateLeft: function () {
        this.$refs.cropper.rotateLeft();
      },
      rotateRight: function () {
        this.$refs.cropper.rotateRight();
      },
      beforeUpload: function (record) {
        var componentInstance = this;
        this.fileName = record.name;
        var fileReaderInstance = new FileReader();
        return fileReaderInstance.readAsDataURL(record), fileReaderInstance.onload = function () {
          componentInstance.options.img = fileReaderInstance.result;
        }, false;
      },
      finish: function (entryValue) {
        var componentInstance2 = this,
          componentInstance3 = this,
          formData = new FormData();
        "blob" === entryValue ? this.$refs.cropper.getCropBlob(function (optionValue) {
          var createObjectURLValue = window.URL.createObjectURL(optionValue);
          componentInstance2.model = true;
          componentInstance2.modelSrc = createObjectURLValue;
          formData.append("file", optionValue, componentInstance2.fileName);
          componentInstance2.$http.post(componentInstance2.uploadUrl, formData, {
            contentType: false,
            processData: false,
            headers: {
              Authorization: computedValue.a.get("Authorization"),
              "Content-Type": "application/x-www-form-urlencoded"
            }
          }).then(function (response) {
            var dataValue = response.data;
            dataValue.code === 2002 ? (componentInstance3.$message.success(componentInstance3.$t("account.settings.basic.UploadAvatarSuccess")), componentInstance3.$emit("UploadAvatarFinish", dataValue.path), componentInstance2.visible = false) : componentInstance3.$message.error(componentInstance3.$t("account.settings.basic.UploadAvatarFailed"));
          });
        }) : this.$refs.cropper.getCropData(function (inputValue) {
          componentInstance2.model = true;
          componentInstance2.modelSrc = inputValue;
        });
      },
      realTime: function (resultValue) {
        this.previews = resultValue;
      }
    }
  },
  componentOptions = componentNormalizer.normalizeComponent(componentsRecord, function () {
    var componentInstance4 = this,
      cValue = componentInstance4._self._c;
    return cValue("a-modal", {
      attrs: {
        title: componentInstance4.$t("account.settings.basic.EditAvatar"),
        visible: componentInstance4.visible,
        maskClosable: false,
        confirmLoading: componentInstance4.confirmLoading,
        width: 800,
        footer: null
      },
      on: {
        cancel: componentInstance4.cancelHandel
      }
    }, [cValue("a-row", [cValue("a-col", {
      style: {
        height: "350px"
      },
      attrs: {
        xs: 24,
        md: 12
      }
    }, [cValue("vue-cropper", {
      ref: "cropper",
      attrs: {
        img: componentInstance4.options.img,
        info: true,
        autoCrop: componentInstance4.options.autoCrop,
        autoCropWidth: componentInstance4.options.autoCropWidth,
        autoCropHeight: componentInstance4.options.autoCropHeight,
        fixedBox: componentInstance4.options.fixedBox
      },
      on: {
        realTime: componentInstance4.realTime
      }
    })], 1), cValue("a-col", {
      style: {
        height: "350px"
      },
      attrs: {
        xs: 24,
        md: 12
      }
    }, [cValue("div", {
      staticClass: "avatar-upload-preview"
    }, [cValue("img", {
      style: componentInstance4.previews.img,
      attrs: {
        src: componentInstance4.previews.url
      }
    })])])], 1), cValue("br"), cValue("a-row", [cValue("a-col", {
      attrs: {
        lg: 2,
        md: 2
      }
    }, [cValue("a-upload", {
      attrs: {
        name: "file",
        beforeUpload: componentInstance4.beforeUpload,
        showUploadList: false
      }
    }, [cValue("a-button", {
      attrs: {
        icon: "upload"
      }
    }, [componentInstance4._v(componentInstance4._s(componentInstance4.$t("account.settings.basic.SelectAvatar")))])], 1)], 1), cValue("a-col", {
      attrs: {
        lg: {
          span: 1,
          offset: 2
        },
        md: 2
      }
    }, [cValue("a-button", {
      attrs: {
        icon: "plus"
      },
      on: {
        click: function (selectedValue) {
          return componentInstance4.changeScale(1);
        }
      }
    })], 1), cValue("a-col", {
      attrs: {
        lg: {
          span: 1,
          offset: 1
        },
        md: 2
      }
    }, [cValue("a-button", {
      attrs: {
        icon: "minus"
      },
      on: {
        click: function (cellValue) {
          return componentInstance4.changeScale(-1);
        }
      }
    })], 1), cValue("a-col", {
      attrs: {
        lg: {
          span: 1,
          offset: 1
        },
        md: 2
      }
    }, [cValue("a-button", {
      attrs: {
        icon: "undo"
      },
      on: {
        click: componentInstance4.rotateLeft
      }
    })], 1), cValue("a-col", {
      attrs: {
        lg: {
          span: 1,
          offset: 1
        },
        md: 2
      }
    }, [cValue("a-button", {
      attrs: {
        icon: "redo"
      },
      on: {
        click: componentInstance4.rotateRight
      }
    })], 1), cValue("a-col", {
      attrs: {
        lg: {
          span: 2,
          offset: 6
        },
        md: 2
      }
    }, [cValue("a-button", {
      attrs: {
        type: "primary"
      },
      on: {
        click: function (rowValue) {
          return componentInstance4.finish("blob");
        }
      }
    }, [componentInstance4._v(componentInstance4._s(componentInstance4.$t("account.settings.basic.AvatarSave")))])], 1)], 1)], 1);
  }, [], false, null, "49f2e7fe", null).exports,
  componentOptions2 = {
    name: "BasicSetting",
    i18n: i18nModule,
    components: {
      AvatarModal: componentOptions
    },
    data: function () {
      return {
        EditForm: this.$form.createForm(this),
        messageShowLoad: false,
        preview: {},
        isMobile: false,
        option: {
          img: "/avatar2.jpg",
          info: true,
          size: 1,
          outputType: "jpeg",
          canScale: false,
          autoCrop: true,
          autoCropWidth: 180,
          autoCropHeight: 180,
          fixedBox: true,
          fixed: true,
          fixedNumber: [1, 1]
        }
      };
    },
    computed: extendsHelper(extendsHelper({}, vuexHelpers.mapGetters("account", ["user"])), {}, {
      isAdmin: function () {
        return this.user && ("Admin" === this.user.Role || "Admin" === this.user.role);
      }
    }),
    created: function () {
      this.GetUserInfo();
    },
    methods: extendsHelper(extendsHelper({}, vuexHelpers.mapActions("account", ["setUser"])), {}, {
      GetUserInfo: function () {
        var componentInstance5 = this;
        this.messageShowLoad = true;
        userAuthApi.getUserInfo().then(function (response2) {
          if (response2.data.code == 200) {
            var infoValue = response2.data.info;
            componentInstance5.option.img = infoValue.avatar;
            var jobRecord = {
              job: infoValue.job,
              name: infoValue.name,
              phone: infoValue.phone,
              profile: infoValue.profile,
              email: infoValue.email
            };
            componentInstance5.isAdmin && (jobRecord.UserName = infoValue.Username);
            componentInstance5.EditForm.setFieldsValue(jobRecord);
          }
        }).finally(function (payloadValue) {
          componentInstance5.messageShowLoad = false;
        });
      },
      SetUserInfo: function () {
        var componentInstance6 = this,
          componentInstance7 = this;
        this.EditForm.validateFields(function (valueA) {
          if (!valueA) {
            var usernameRecord = {
              Username: componentInstance6.isAdmin ? componentInstance6.EditForm.getFieldValue("UserName") : void 0,
              job: componentInstance6.EditForm.getFieldValue("job"),
              name: componentInstance6.EditForm.getFieldValue("name"),
              phone: componentInstance6.EditForm.getFieldValue("phone"),
              profile: componentInstance6.EditForm.getFieldValue("profile"),
              email: componentInstance6.EditForm.getFieldValue("email")
            };
            componentInstance7.messageShowLoad = true;
            userAuthApi.setUserInfo(usernameRecord).then(function (response3) {
              response3.data.code == 200 ? (response3.data.token && response3.data.expireAt && request.setAuthToken({
                token: response3.data.token,
                expireAt: response3.data.expireAt
              }), response3.data.user && componentInstance7.setUser(Object.assign({}, componentInstance7.user, response3.data.user)), componentInstance7.$message.success(componentInstance7.$t("account.settings.basic.UserUpdateSuccess"))) : componentInstance7.$message.error(response3.data.code == 1001 ? componentInstance7.$t("account.settings.UserAdd.AddUserExist") : componentInstance7.$t("account.settings.basic.UserUpdateFailed"));
            }).catch(function (valueB) {
              componentInstance7.messageShowLoad = false;
              componentInstance7.$message.error(componentInstance7.$t("account.settings.basic.UserUpdateFailed"));
            }).finally(function (valueC) {
              componentInstance7.messageShowLoad = false;
            });
          }
        });
      },
      setAvatar: function (valueD) {
        this.option.img = valueD;
        this.user.avatar = this.option.img;
        this.setUser(this.user);
      }
    })
  },
  componentOptions3 = {
    name: "SecuritySetting",
    i18n: i18nModule,
    data: function () {
      return {
        isMobile: false,
        messageShowLoad: false,
        EditForm: this.$form.createForm(this)
      };
    },
    methods: {
      SetUserPassword: function () {
        var componentInstance8 = this,
          componentInstance9 = this;
        this.EditForm.validateFields(function (valueE) {
          if (!valueE) {
            var oldPasswordRecord = {
              oldPassword: computedValue2.a(componentInstance8.EditForm.getFieldValue("OldPassword")),
              newPassword: computedValue2.a(componentInstance8.EditForm.getFieldValue("ConfirmPassword"))
            };
            componentInstance9.messageShowLoad = true;
            userAuthApi.setUserPassword(oldPasswordRecord).then(function (response4) {
              response4.data.code == 200 ? componentInstance9.$message.success(componentInstance9.$t("account.settings.security.PasswordUpdateSuccess")) : componentInstance9.$message.error(componentInstance9.$t("account.settings.security.PasswordUpdateFailed"));
            }).catch(function (valueF) {
              componentInstance9.messageShowLoad = false;
              componentInstance9.$message.error(componentInstance9.$t("account.settings.security.PasswordUpdateFailed"));
            }).finally(function (valueG) {
              componentInstance9.messageShowLoad = false;
            });
          }
        });
      },
      handleConfirmBlur: function (event) {
        var fieldValue = event.target.value;
        this.confirmDirty = this.confirmDirty || !!fieldValue;
      },
      compareToFirstPassword: function (valueH, valueJ, valueK) {
        var editFormValue = this.EditForm;
        valueJ && valueJ !== editFormValue.getFieldValue("NewPassword") ? valueK(this.$t("account.settings.security.PasswordNotSame")) : valueK();
      },
      validateToNextPassword: function (valueL, valueM, valueN) {
        var editFormValue2 = this.EditForm;
        valueM && this.confirmDirty && editFormValue2.validateFields(["ConfirmPassword"], {
          force: true
        });
        valueN();
      },
      validatePasswordComplexityRule: function (valueP, valueQ, valueR) {
        valueQ && !passwordPolicy.isValidStrongPassword(valueQ) ? valueR(this.$t("account.settings.security.password-complexity")) : valueR();
      }
    }
  };
export default {
  data: function () {
    return {
      mode: "inline",
      page: {},
      openKeys: "basic",
      selectedKeys: [],
      isMobile: false,
      preview: {},
      option: {
        img: "/avatar2.jpg",
        info: true,
        size: 1,
        outputType: "jpeg",
        canScale: false,
        autoCrop: true,
        autoCropWidth: 180,
        autoCropHeight: 180,
        fixedBox: true,
        fixed: true,
        fixedNumber: [1, 1]
      },
      pageTitle: ""
    };
  },
  components: {
    BasicSetting: componentOptions2,
    SecuritySetting: componentOptions3,
    DeviceSecurity: {
      name: "DeviceSecurity",
      render: function (h) {
        return h("div", {
          class: "device-security"
        });
      }
    }
  },
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapGetters("account", ["user"])), {}, {
    isAdmin: function () {
      return this.user && ("Admin" === this.user.Role || "Admin" === this.user.role);
    }
  }),
  mounted: function () {
    this.updateMenu();
  },
  methods: {
    onOpenChange: function (valueS) {
      this.openKeys = valueS;
    },
    updateMenu: function () {
      var derivedList = this.$route.matched.concat();
      this.selectedKeys = [derivedList.pop().path];
    }
  },
  watch: {
    $route: function (valueT) {
      this.updateMenu();
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-5f0fdb1b.css */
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
  -webkit-animation: nprogress-spinner-49f2e7fe 0.4s linear infinite;
  animation: nprogress-spinner-49f2e7fe 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-49f2e7fe {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-49f2e7fe {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.avatar-upload-preview {
  position: absolute;
  top: 50%;
  -webkit-transform: translate(50%, -50%);
  transform: translate(50%, -50%);
  width: 180px;
  height: 180px;
  border-radius: 50%;
  -webkit-box-shadow: 0 0 4px #ccc;
  box-shadow: 0 0 4px #ccc;
  overflow: hidden;
}
.avatar-upload-preview img {
  width: 100%;
  height: 100%;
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
  -webkit-animation: nprogress-spinner-d039bd32 0.4s linear infinite;
  animation: nprogress-spinner-d039bd32 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-d039bd32 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-d039bd32 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.ant-form-item {
  margin-bottom: 2px;
}
.avatar-upload-wrapper {
  height: 200px;
  width: 100%;
}
.ant-upload-preview {
  position: relative;
  margin: 0 auto;
  width: 100%;
  max-width: 180px;
  border-radius: 50%;
  -webkit-box-shadow: 0 0 4px #ccc;
  box-shadow: 0 0 4px #ccc;
}
.ant-upload-preview .upload-icon {
  position: absolute;
  top: 0;
  right: 10px;
  font-size: 1.4rem;
  padding: 0.5rem;
  background: rgba(222, 221, 221, 0.7);
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.2);
}
.ant-upload-preview .mask {
  opacity: 0;
  position: absolute;
  background: rgba(0, 0, 0, 0.4);
  cursor: pointer;
  -webkit-transition: opacity 0.4s;
  transition: opacity 0.4s;
}
.ant-upload-preview .mask:hover {
  opacity: 1;
}
.ant-upload-preview .mask i {
  font-size: 2rem;
  position: absolute;
  top: 50%;
  left: 50%;
  margin-left: -1rem;
  margin-top: -1rem;
  color: #d6d6d6;
}
.ant-upload-preview .mask,
.ant-upload-preview img {
  width: 100%;
  max-width: 180px;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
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
  -webkit-animation: nprogress-spinner-682c1f00 0.4s linear infinite;
  animation: nprogress-spinner-682c1f00 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-682c1f00 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-682c1f00 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.ant-form-item {
  margin-bottom: 20px;
}
.avatar-upload-wrapper {
  height: 200px;
  width: 100%;
}
.ant-upload-preview {
  position: relative;
  margin: 0 auto;
  width: 100%;
  max-width: 180px;
  border-radius: 50%;
  -webkit-box-shadow: 0 0 4px #ccc;
  box-shadow: 0 0 4px #ccc;
}
.ant-upload-preview .upload-icon {
  position: absolute;
  top: 0;
  right: 10px;
  font-size: 1.4rem;
  padding: 0.5rem;
  background: rgba(222, 221, 221, 0.7);
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.2);
}
.ant-upload-preview .mask {
  opacity: 0;
  position: absolute;
  background: rgba(0, 0, 0, 0.4);
  cursor: pointer;
  -webkit-transition: opacity 0.4s;
  transition: opacity 0.4s;
}
.ant-upload-preview .mask:hover {
  opacity: 1;
}
.ant-upload-preview .mask i {
  font-size: 2rem;
  position: absolute;
  top: 50%;
  left: 50%;
  margin-left: -1rem;
  margin-top: -1rem;
  color: #d6d6d6;
}
.ant-upload-preview .mask,
.ant-upload-preview img {
  width: 100%;
  max-width: 180px;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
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
  -webkit-animation: nprogress-spinner-837904f8 0.4s linear infinite;
  animation: nprogress-spinner-837904f8 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-837904f8 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-837904f8 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.device-security {
  max-width: 100%;
}
.device-binding-status {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 10px;
  margin: 32px 0 12px;
  font-size: 18px;
}
.device-binding-hint {
  margin: 12px 0 0;
  color: rgba(0, 0, 0, 0.65);
  line-height: 1.6;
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
  -webkit-animation: nprogress-spinner-fdb76a3c 0.4s linear infinite;
  animation: nprogress-spinner-fdb76a3c 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-fdb76a3c {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-fdb76a3c {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.account-settings-info-main {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
.account-settings-info-main.mobile {
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  padding: 0 16px;
}
.account-settings-info-left {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 220px;
  flex: 0 0 220px;
  padding: 0 16px;
  border-right: 1px solid #f0f2f5;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.account-settings-info-left.mobile {
  -webkit-box-flex: 0;
  -ms-flex: none;
  flex: none;
  border-right: none;
  border-bottom: 1px solid #f0f2f5;
  padding: 0 0 16px;
  margin-bottom: 16px;
  width: 100% !important;
}
.account-settings-info-right {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  padding: 0 24px;
  overflow-y: auto;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  height: 100%;
}
.account-settings-info-right.mobile {
  padding: 0;
  height: calc(100% - 60px);
}
.footer {
  padding: 20px 20px 15px;
  text-align: center;
  background-color: #f9fafb;
  border-top: 1px solid #f0f2f5;
}
.footer .links {
  margin-bottom: 12px;
}
.footer .links a {
  color: #4e5969;
  font-size: 14px;
  margin: 0 15px;
  text-decoration: none;
  -webkit-transition: all 0.2s ease;
  transition: all 0.2s ease;
}
.footer .links a:hover {
  color: #2c83d8;
}
.footer .links a .anticon {
  margin-right: 5px;
  vertical-align: middle;
  font-size: 15px;
}
.footer .copyright {
  color: #86909c;
  font-size: 13px;
  line-height: 1.5;
  margin: 5px 0;
}
.footer .copyright a {
  color: #6b7785;
  text-decoration: none;
  -webkit-transition: color 0.2s ease;
  transition: color 0.2s ease;
}
.footer .copyright a:hover {
  color: #2c83d8;
}
.footer .copyright .anticon {
  margin: 0 4px;
  vertical-align: middle;
  color: #86909c;
}
.footer .copyright:last-child {
  margin-top: 8px;
  font-size: 12px;
  color: #aeb4bb;
}
</style>
