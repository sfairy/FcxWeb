<template>
<a-card :title="$t('SystemUpgrade.about')" :headStyle="{'font-size':'20px','font-weight':600}">
  <a-list item-layout="horizontal">
    <a-list-item>
      <a-list-item-meta :description="currentVersionDes">
        <a slot="title">
          {{ systemName }}</a>
          <a-avatar :src="systemLogo" slot="avatar">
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
              {{ $t('SystemUpgrade.AuthUpload') }}</a-button>
            </a-upload>
          </p>
        </a-card>
      </a-spin>
    </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as systemApi from "@/api/services/SystemApi";
import * as vuexHelpers from "vuex";
import * as routes from "@/constants/Routes";
export default defineLooseComponent({
  name: "SystemParams",
  data: function(this: any) {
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
  created: function(this: any) {},
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["isMobile", "theme", "layout", "footerLinks", "systemName", "copyright", "fixedHeader", "fixedSideBar", "fixedTabs", "versionDate", "versionBete", "systemVersion"])), {}, {
    systemLogo: function(this: any) {
      return this.$store.state.setting.SystemLogo;
    },
    IsLicense: function(this: any) {
      return this.$store.state.setting.IsOEM;
    }
  }),
  methods: {
    beforeUpload: function(this: any) {
      this.$message.loading({
        content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
        duration: 0
      });
    },
    BeginUpgrade: function(this: any) {
      var componentInstance = this;
      this.$confirm({
        title: this.$t("SystemUpgrade.UpgradeConfirm"),
        content: this.$t("SystemUpgrade.UpgradeContent"),
        okText: this.$t("SystemUpgrade.ConfirmUpgrade"),
        cancelText: this.$t("SystemUpgrade.ConfirmCancel"),
        onOk: function(this: any) {
          componentInstance.$message.loading(componentInstance.$t("SystemUpgrade.BeginUpgradeLoading"), 0);
          systemApi.beginUpgrade().then(function(this: any, response?: any) {
            componentInstance.$message.destroy();
            response.data.code == 0 ? (componentInstance.remoteVersion = response.data.Result.currentVersion, componentInstance.remoteIsBete = response.data.Result.IsBete, componentInstance.remoteDate = response.data.Result.versionData, componentInstance.remoteVersionLog = response.data.Result.currentVersionDescribeCH, componentInstance.RemoteVersionDes = componentInstance.$t("SystemUpgrade.RemoteVersion") + ":" + componentInstance.remoteVersion + "  (" + (componentInstance.remoteIsBete ? componentInstance.$t("SystemUpgrade.BeteVersion") : componentInstance.$t("SystemUpgrade.RCVersion")) + ")    " + componentInstance.$t("SystemUpgrade.VersionDate") + ":" + componentInstance.remoteDate + "    (x64)") : response.data.code == 4006 ? componentInstance.$message.error(componentInstance.$t("SystemUpgrade.OnlineCheckNoAuth")) : componentInstance.$message.error(componentInstance.$t("SystemUpgrade.OnlineCheckError"));
            setTimeout(function(this: any) {
              componentInstance.$message.destroy();
            }, 5000);
            componentInstance.messageShowLoad = false;
          }).catch(function(this: any, fieldValue?: any) {
            componentInstance.messageShowLoad = false;
            componentInstance.$message.success(componentInstance.$t("SystemUpgrade.BeginUpgradeLoading"));
            setTimeout(function(this: any) {
              location.reload();
            }, 10000);
          });
        }
      });
    },
    OnlineUpgrade: function(this: any) {
      var componentInstanceSecondary = this,
        debugEnableRecord: Record<string, any> = {
          DebugEnable: this.DebugEnable
        };
      this.messageShowLoad = true;
      systemApi.onlineCheckUpgrade(debugEnableRecord).then(function(this: any, responseSecondary?: any) {
        responseSecondary.data.code == 0 ? (componentInstanceSecondary.remoteVersion = responseSecondary.data.Result.currentVersion, componentInstanceSecondary.remoteIsBete = responseSecondary.data.Result.IsBete, componentInstanceSecondary.remoteDate = responseSecondary.data.Result.versionData, componentInstanceSecondary.remoteVersionLog = responseSecondary.data.Result.currentVersionDescribeCH) : componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("SystemUpgrade.OnlineCheckError"));
        componentInstanceSecondary.messageShowLoad = false;
      }).catch(function(this: any, itemValue?: any) {
        componentInstanceSecondary.messageShowLoad = false;
        componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("loginPage.serverError"), 3);
      });
    },
    localUpgradeCharge: function(this: any, fileValue?: any) {
      this.dataSource = [];
      if (this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 0 ? (this.$message.success("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.AuthUploadLoading")), this.$store.state.setting.IsOEM = responseValue.Oem, window.location.reload()) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else {
        if ("uploading" === fileValue.file.status) {}else "error" === fileValue.file.status && (this.$message.loading(this.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function(this: any) {
          location.reload();
        }, 10000));
      }
      this.messageShowLoad = false;
    }
  }
});
</script>
<style src="@/styles/views/system/AboutSystem.css"></style>
