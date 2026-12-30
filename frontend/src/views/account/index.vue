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

<script>import { interopDefault } from "@/utils/runtime.js";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as cookie from "@/constants/modules/cookie.js";
import * as routes from "@/constants/routes.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
import * as userAuthApi from "@/api/services/userAuthApi.js";
import * as vuexHelpers from "@/constants/modules/vuexHelpers.js";
import * as request from "@/api/services/request.js";
import * as md5 from "@/constants/modules/md5.js";
import * as passwordPolicy from "@/utils/modules/passwordPolicy.js";
import * as i18n2 from "@/constants/modules/i18n.js";
import * as vueCropperModule from "@/mixins/vueCropper.js";
import * as i18nModule from "@/constants/modules/i18n.js";
const computedValue = interopDefault(cookie);
const computedValue2 = interopDefault(md5);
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
<style src="@/styles/chunks/chunk-5f0fdb1b.css"></style>
