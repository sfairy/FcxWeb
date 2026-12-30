<template>
<div class="page-header-index-wide">
  <a-card :style="{height:&quot;100%&quot;}" :bordered="false" :bodyStyle="{padding:&quot;16px 0&quot;,height:&quot;100%&quot;}">
    <div :class="{mobile:isMobile}" class="account-settings-info-main">
      <div class="account-settings-info-left">
        <a-menu :class="[&quot;avatar-menu&quot;]" :style="{border:&quot;0&quot;,width:isMobile?&quot;560px&quot;:&quot;auto&quot;}" :mode="isMobile?&quot;horizontal&quot;:&quot;inline&quot;" :selectedKeys="selectedKeys" type="inner">
          <a-menu-item key="/account/settings/basic" :class="&quot;basic&quot;==openKeys?&quot;ant-menu-item ant-menu-item-selected&quot;:&quot;&quot;" @click="(event275) => (onOpenChange(&quot;basic&quot;))">
            {{ " "+$t("account.settings.menuMap.basic")+" " }}</a-menu-item>
            <a-menu-item key="/account/settings/security" :class="&quot;security&quot;==openKeys?&quot;ant-menu-item ant-menu-item-selected&quot;:&quot;&quot;" @click="(event277) => (onOpenChange(&quot;security&quot;))">
              {{ " "+$t("account.settings.menuMap.security")+" " }}</a-menu-item>
              <template v-if="isAdmin">
                <a-menu-item key="/account/settings/device" :class="&quot;device&quot;==openKeys?&quot;ant-menu-item ant-menu-item-selected&quot;:&quot;&quot;" @click="(event279) => (onOpenChange(&quot;device&quot;))">
                  设备安全</a-menu-item>
                </template>
                <template v-else>
                </template>
              </a-menu>
            </div>
            <div class="account-settings-info-right">
              <template v-if="&quot;basic&quot;==openKeys">
                <basic-setting>
                </basic-setting>
              </template>
              <template v-else>
              </template>
              <template v-if="&quot;security&quot;==openKeys">
                <security-setting>
                </security-setting>
              </template>
              <template v-else>
              </template>
              <template v-if="&quot;device&quot;==openKeys">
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

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_68 from "@/constants/modules/5530.js";
import * as module_69 from "@/constants/modules/a78e.js";
import * as module_71 from "@/constants/routes.js";
import * as module_73 from "@/utils/modules/2877.js";
import * as module_75 from "@/constants/modules/93d6.js";
import * as module_76 from "@/constants/modules/2f62.js";
import * as module_77 from "@/api/services/b775.js";
import * as module_79 from "@/constants/modules/e1e9.js";
import * as module_80 from "@/constants/modules/8237.js";
import * as module_82 from "@/utils/modules/df9b.js";
import * as module_84 from "@/constants/modules/57f9.js";
import * as module_85 from "@/constants/modules/89fe.js";
import * as module_86 from "@/constants/modules/9b8a.js";
import * as module_88 from "@/constants/modules/263e.js";
import * as __inline_7e79 from "@/mixins/7e79.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_49a0 from "@/constants/modules/49a0.js";
import * as __inline_e1e9 from "@/constants/modules/e1e9.js";
import * as __inline_df9b from "@/utils/modules/df9b.js";
import * as __inline_57f9 from "@/constants/modules/57f9.js";
import * as __inline_9b8a from "@/constants/modules/9b8a.js";
import * as __inline_263e from "@/constants/modules/263e.js";
const local70 = __interopDefault(module_69);
const local81 = __interopDefault(module_80);
var record72 = {
    components: {
      VueCropper: __inline_7e79.VueCropper
    },
    i18n: __inline_89fe,
    data: function () {
      return {
        visible: false,
        id: null,
        confirmLoading: false,
        fileList: [],
        uploading: false,
        uploadUrl: module_71.UPLOADUSERAVATAR,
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
      edit: function (param113) {
        this.visible = true;
        this.id = param113;
      },
      close: function () {
        this.id = null;
        this.visible = false;
      },
      cancelHandel: function () {
        this.close();
      },
      changeScale: function (param115) {
        param115 = param115 || 1;
        this.$refs.cropper.changeScale(param115);
      },
      rotateLeft: function () {
        this.$refs.cropper.rotateLeft();
      },
      rotateRight: function () {
        this.$refs.cropper.rotateRight();
      },
      beforeUpload: function (param117) {
        var vm118 = this;
        this.fileName = param117.name;
        var instance119 = new FileReader();
        return instance119.readAsDataURL(param117), instance119.onload = function () {
          vm118.options.img = instance119.result;
        }, false;
      },
      finish: function (param123) {
        var vm124 = this,
          vm125 = this,
          instance126 = new FormData();
        "blob" === param123 ? this.$refs.cropper.getCropBlob(function (param131) {
          var local132 = window.URL.createObjectURL(param131);
          vm124.model = true;
          vm124.modelSrc = local132;
          instance126.append("file", param131, vm124.fileName);
          vm124.$http.post(vm124.uploadUrl, instance126, {
            contentType: false,
            processData: false,
            headers: {
              Authorization: local70.a.get("Authorization"),
              "Content-Type": "application/x-www-form-urlencoded"
            }
          }).then(function (param135) {
            var local136 = param135.data;
            local136.code === 2002 ? (vm125.$message.success(vm125.$t("account.settings.basic.UploadAvatarSuccess")), vm125.$emit("UploadAvatarFinish", local136.path), vm124.visible = false) : vm125.$message.error(vm125.$t("account.settings.basic.UploadAvatarFailed"));
          });
        }) : this.$refs.cropper.getCropData(function (param139) {
          vm124.model = true;
          vm124.modelSrc = param139;
        });
      },
      realTime: function (param141) {
        this.previews = param141;
      }
    }
  },
  local74 = module_73.a(record72, function () {
    var vm143 = this,
      local144 = vm143._self._c;
    return local144("a-modal", {
      attrs: {
        title: vm143.$t("account.settings.basic.EditAvatar"),
        visible: vm143.visible,
        maskClosable: false,
        confirmLoading: vm143.confirmLoading,
        width: 800,
        footer: null
      },
      on: {
        cancel: vm143.cancelHandel
      }
    }, [local144("a-row", [local144("a-col", {
      style: {
        height: "350px"
      },
      attrs: {
        xs: 24,
        md: 12
      }
    }, [local144("vue-cropper", {
      ref: "cropper",
      attrs: {
        img: vm143.options.img,
        info: true,
        autoCrop: vm143.options.autoCrop,
        autoCropWidth: vm143.options.autoCropWidth,
        autoCropHeight: vm143.options.autoCropHeight,
        fixedBox: vm143.options.fixedBox
      },
      on: {
        realTime: vm143.realTime
      }
    })], 1), local144("a-col", {
      style: {
        height: "350px"
      },
      attrs: {
        xs: 24,
        md: 12
      }
    }, [local144("div", {
      staticClass: "avatar-upload-preview"
    }, [local144("img", {
      style: vm143.previews.img,
      attrs: {
        src: vm143.previews.url
      }
    })])])], 1), local144("br"), local144("a-row", [local144("a-col", {
      attrs: {
        lg: 2,
        md: 2
      }
    }, [local144("a-upload", {
      attrs: {
        name: "file",
        beforeUpload: vm143.beforeUpload,
        showUploadList: false
      }
    }, [local144("a-button", {
      attrs: {
        icon: "upload"
      }
    }, [vm143._v(vm143._s(vm143.$t("account.settings.basic.SelectAvatar")))])], 1)], 1), local144("a-col", {
      attrs: {
        lg: {
          span: 1,
          offset: 2
        },
        md: 2
      }
    }, [local144("a-button", {
      attrs: {
        icon: "plus"
      },
      on: {
        click: function (param147) {
          return vm143.changeScale(1);
        }
      }
    })], 1), local144("a-col", {
      attrs: {
        lg: {
          span: 1,
          offset: 1
        },
        md: 2
      }
    }, [local144("a-button", {
      attrs: {
        icon: "minus"
      },
      on: {
        click: function (param149) {
          return vm143.changeScale(-1);
        }
      }
    })], 1), local144("a-col", {
      attrs: {
        lg: {
          span: 1,
          offset: 1
        },
        md: 2
      }
    }, [local144("a-button", {
      attrs: {
        icon: "undo"
      },
      on: {
        click: vm143.rotateLeft
      }
    })], 1), local144("a-col", {
      attrs: {
        lg: {
          span: 1,
          offset: 1
        },
        md: 2
      }
    }, [local144("a-button", {
      attrs: {
        icon: "redo"
      },
      on: {
        click: vm143.rotateRight
      }
    })], 1), local144("a-col", {
      attrs: {
        lg: {
          span: 2,
          offset: 6
        },
        md: 2
      }
    }, [local144("a-button", {
      attrs: {
        type: "primary"
      },
      on: {
        click: function (param151) {
          return vm143.finish("blob");
        }
      }
    }, [vm143._v(vm143._s(vm143.$t("account.settings.basic.AvatarSave")))])], 1)], 1)], 1);
  }, [], false, null, "49f2e7fe", null).exports,
  record78 = {
    name: "BasicSetting",
    i18n: __inline_89fe,
    components: {
      AvatarModal: local74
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
    computed: module_68.a(module_68.a({}, module_76.c("account", ["user"])), {}, {
      isAdmin: function () {
        return this.user && ("Admin" === this.user.Role || "Admin" === this.user.role);
      }
    }),
    created: function () {
      this.GetUserInfo();
    },
    methods: module_68.a(module_68.a({}, module_76.d("account", ["setUser"])), {}, {
      GetUserInfo: function () {
        var vm153 = this;
        this.messageShowLoad = true;
        module_75.e().then(function (param155) {
          if (param155.data.code == 200) {
            var local156 = param155.data.info;
            vm153.option.img = local156.avatar;
            var record157 = {
              job: local156.job,
              name: local156.name,
              phone: local156.phone,
              profile: local156.profile,
              email: local156.email
            };
            vm153.isAdmin && (record157.UserName = local156.Username);
            vm153.EditForm.setFieldsValue(record157);
          }
        }).finally(function (param161) {
          vm153.messageShowLoad = false;
        });
      },
      SetUserInfo: function () {
        var vm163 = this,
          vm164 = this;
        this.EditForm.validateFields(function (param167) {
          if (!param167) {
            var record168 = {
              Username: vm163.isAdmin ? vm163.EditForm.getFieldValue("UserName") : void 0,
              job: vm163.EditForm.getFieldValue("job"),
              name: vm163.EditForm.getFieldValue("name"),
              phone: vm163.EditForm.getFieldValue("phone"),
              profile: vm163.EditForm.getFieldValue("profile"),
              email: vm163.EditForm.getFieldValue("email")
            };
            vm164.messageShowLoad = true;
            module_75.f(record168).then(function (param171) {
              param171.data.code == 200 ? (param171.data.token && param171.data.expireAt && module_77.h({
                token: param171.data.token,
                expireAt: param171.data.expireAt
              }), param171.data.user && vm164.setUser(Object.assign({}, vm164.user, param171.data.user)), vm164.$message.success(vm164.$t("account.settings.basic.UserUpdateSuccess"))) : vm164.$message.error(param171.data.code == 1001 ? vm164.$t("account.settings.UserAdd.AddUserExist") : vm164.$t("account.settings.basic.UserUpdateFailed"));
            }).catch(function (param173) {
              vm164.messageShowLoad = false;
              vm164.$message.error(vm164.$t("account.settings.basic.UserUpdateFailed"));
            }).finally(function (param175) {
              vm164.messageShowLoad = false;
            });
          }
        });
      },
      setAvatar: function (param177) {
        this.option.img = param177;
        this.user.avatar = this.option.img;
        this.setUser(this.user);
      }
    })
  },
  record83 = {
    name: "SecuritySetting",
    i18n: __inline_89fe,
    data: function () {
      return {
        isMobile: false,
        messageShowLoad: false,
        EditForm: this.$form.createForm(this)
      };
    },
    methods: {
      SetUserPassword: function () {
        var vm185 = this,
          vm186 = this;
        this.EditForm.validateFields(function (param189) {
          if (!param189) {
            var record190 = {
              oldPassword: local81()(vm185.EditForm.getFieldValue("OldPassword")),
              newPassword: local81()(vm185.EditForm.getFieldValue("ConfirmPassword"))
            };
            vm186.messageShowLoad = true;
            module_75.g(record190).then(function (param193) {
              param193.data.code == 200 ? vm186.$message.success(vm186.$t("account.settings.security.PasswordUpdateSuccess")) : vm186.$message.error(vm186.$t("account.settings.security.PasswordUpdateFailed"));
            }).catch(function (param195) {
              vm186.messageShowLoad = false;
              vm186.$message.error(vm186.$t("account.settings.security.PasswordUpdateFailed"));
            }).finally(function (param197) {
              vm186.messageShowLoad = false;
            });
          }
        });
      },
      handleConfirmBlur: function (param199) {
        var local200 = param199.target.value;
        this.confirmDirty = this.confirmDirty || !!local200;
      },
      compareToFirstPassword: function (param203, param204, param205) {
        var local206 = this.EditForm;
        param204 && param204 !== local206.getFieldValue("NewPassword") ? param205(this.$t("account.settings.security.PasswordNotSame")) : param205();
      },
      validateToNextPassword: function (param211, param212, param213) {
        var local214 = this.EditForm;
        param212 && this.confirmDirty && local214.validateFields(["ConfirmPassword"], {
          force: true
        });
        param213();
      },
      validatePasswordComplexityRule: function (param219, param220, param221) {
        param220 && !module_82.a(param220) ? param221(this.$t("account.settings.security.password-complexity")) : param221();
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
    BasicSetting: module_79,
    SecuritySetting: module_84,
    DeviceSecurity: module_86
  },
  computed: module_68.a(module_68.a({}, module_76.c("account", ["user"])), {}, {
    isAdmin: function () {
      return this.user && ("Admin" === this.user.Role || "Admin" === this.user.role);
    }
  }),
  mounted: function () {
    this.updateMenu();
  },
  methods: {
    onOpenChange: function (param265) {
      this.openKeys = param265;
    },
    updateMenu: function () {
      var local267 = this.$route.matched.concat();
      this.selectedKeys = [local267.pop().path];
    }
  },
  watch: {
    $route: function (param269) {
      this.updateMenu();
    }
  }
};</script>
<style src="@/styles/chunks/chunk-5f0fdb1b.css"></style>
