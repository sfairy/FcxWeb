<template>
<a-card :title="$t('SystemUpgrade.about')" :headStyle="{'font-size':'20px','font-weight':600}">
  <a-list item-layout="horizontal">
    <a-list-item>
      <a-list-item-meta :description="currentVersionDes">
        <a slot="title">
          {{ systemName }}</a>
          <a-avatar slot="avatar" :src="systemLogo">
          </a-avatar>
        </a-list-item-meta>
      </a-list-item>
    </a-list>
    <a-spin :spinning="messageShowLoad">
      <a-card>
        <p style="margin-top: 20px">
          <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
            <a-button type="default">
              <a-icon type="upload">
              </a-icon>
              {{ " "+$t("SystemUpgrade.AuthUpload")+" " }}</a-button>
            </a-upload>
          </p>
        </a-card>
      </a-spin>
    </a-card>
</template>

<script>import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as systemApi from "@/api/services/systemApi.js";
import * as vuexHelpers from "@/constants/modules/vuexHelpers.js";
import * as routes from "@/constants/routes.js";
import * as i18n from "@/constants/modules/i18n.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "SystemParams",
  data: function () {
    return {
      currentVersionDes: "",
      RemoteVersionDes: "",
      remoteVersion: "",
      localUpgradeUrl: routes.AUTHUPLOAD,
      remoteDate: "",
      remoteVersionLog: "",
      remoteIsBete: false,
      messageShowLoad: false
    };
  },
  components: {},
  created: function () {},
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["isMobile", "theme", "layout", "footerLinks", "systemName", "copyright", "fixedHeader", "fixedSideBar", "fixedTabs", "versionDate", "versionBete", "systemVersion"])), {}, {
    systemLogo: function () {
      return this.$store.state.setting.SystemLogo;
    },
    IsLicense: function () {
      return this.$store.state.setting.IsOEM;
    }
  }),
  methods: {
    beforeUpload: function () {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        duration: 0
      });
    },
    BeginUpgrade: function () {
      var componentInstance = this;
      this.$confirm({
        title: this.$t("SystemUpgrade.UpgradeConfirm"),
        content: this.$t("SystemUpgrade.UpgradeContent"),
        okText: this.$t("SystemUpgrade.ConfirmUpgrade"),
        cancelText: this.$t("SystemUpgrade.ConfirmCancel"),
        onOk: function () {
          componentInstance.$message.loading(componentInstance.$t("SystemUpgrade.BeginUpgradeLoading"), 0);
          systemApi.beginUpgrade().then(function (response2) {
            componentInstance.$message.destroy();
            response2.data.code == 0 ? (componentInstance.remoteVersion = response2.data.Result.currentVersion, componentInstance.remoteIsBete = response2.data.Result.IsBete, componentInstance.remoteDate = response2.data.Result.versionData, componentInstance.remoteVersionLog = response2.data.Result.currentVersionDescribeCH, componentInstance.RemoteVersionDes = componentInstance.$t("SystemUpgrade.RemoteVersion") + ":" + componentInstance.remoteVersion + "  (" + (componentInstance.remoteIsBete ? componentInstance.$t("SystemUpgrade.BeteVersion") : componentInstance.$t("SystemUpgrade.RCVersion")) + ")    " + componentInstance.$t("SystemUpgrade.VersionDate") + ":" + componentInstance.remoteDate + "    (x64)") : response2.data.code == 4006 ? componentInstance.$message.error(componentInstance.$t("SystemUpgrade.OnlineCheckNoAuth")) : componentInstance.$message.error(componentInstance.$t("SystemUpgrade.OnlineCheckError"));
            setTimeout(function () {
              componentInstance.$message.destroy();
            }, 5000);
            componentInstance.messageShowLoad = false;
          }).catch(function (value) {
            componentInstance.messageShowLoad = false;
            componentInstance.$message.success(componentInstance.$t("SystemUpgrade.BeginUpgradeLoading"));
            setTimeout(function () {
              location.reload();
            }, 10000);
          });
        }
      });
    },
    OnlineUpgrade: function () {
      var componentInstance2 = this,
        debugEnableRecord = {
          DebugEnable: this.DebugEnable
        };
      this.messageShowLoad = true;
      systemApi.onlineCheckUpgrade(debugEnableRecord).then(function (response3) {
        response3.data.code == 0 ? (componentInstance2.remoteVersion = response3.data.Result.currentVersion, componentInstance2.remoteIsBete = response3.data.Result.IsBete, componentInstance2.remoteDate = response3.data.Result.versionData, componentInstance2.remoteVersionLog = response3.data.Result.currentVersionDescribeCH) : componentInstance2.$message.error(componentInstance2.$t("SystemUpgrade.OnlineCheckError"));
        componentInstance2.messageShowLoad = false;
      }).catch(function (itemValue) {
        componentInstance2.messageShowLoad = false;
        componentInstance2.$message.error(componentInstance2.$t("loginPage.serverError"), 3);
      });
    },
    localUpgradeCharge: function (fileValue) {
      this.dataSource = [];
      if (this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 0 ? (this.$message.success("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.AuthUploadLoading")), this.$store.state.setting.IsOEM = responseValue.Oem, window.location.reload()) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else {
        if ("uploading" === fileValue.file.status) ;else "error" === fileValue.file.status && (this.$message.loading(this.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function () {
          location.reload();
        }, 10000));
      }
      this.messageShowLoad = false;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4f23a5e4.css"></style>
