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
    <template v-if="IsAuthTimeLimit">
      <div style="margin: 16px 0; padding: 20px; background: #fff5f5; border-radius: 8px; border: 1px solid #ffccc7">
        <div style="display: flex; align-items: center">
          <a-icon style="color: #ff4d4f; font-size: 20px; margin-right: 10px" type="exclamation-circle">
          </a-icon>
          <div>
            <h4 style="margin: 0 0 8px 0; font-size: 15px; font-weight: 600; color: #2d3748">
              {{ $t('SystemUpgrade.AuthExpiredTitle') }}</h4>
              <p style="margin: 0; font-size: 14px; color: #e53e3e">
                {{ $t('SystemUpgrade.AuthExpiredDesc') }}</p>
              </div>
            </div>
          </div>
        </template>
        <template v-if="IsAuthLimit&amp;&amp;!IsAuthTimeLimit">
          <div style="margin: 16px 0; padding: 20px; background: #f0f7ff; border-radius: 8px; border: 1px solid #dee2e6">
            <div style="display: flex; align-items: center; margin-bottom: 16px">
              <a-icon style="color: #40a9ff; font-size: 20px; margin-right: 10px" type="clock-circle">
              </a-icon>
              <h4 style="margin: 0; font-size: 15px; font-weight: 600; color: #2d3748">
                {{ $t('SystemUpgrade.RemainingLicenseTime') }}</h4>
              </div>
              <div style="display: flex; gap: 30px; align-items: center">
                <div style="text-align: center">
                  <p style="margin: 0; font-size: 32px; font-weight: 700; color: #1890ff">
                    {{ licenseRemainDays }}</p>
                    <p style="margin: 0; font-size: 14px; color: #718096">
                      {{ $t('SystemUpgrade.Days') }}</p>
                    </div>
                    <span style="font-size: 24px; color: #cbd5e0">
                      :</span>
                      <div style="text-align: center">
                        <p style="margin: 0; font-size: 32px; font-weight: 700; color: #1890ff">
                          {{ licenseRemainHours }}</p>
                          <p style="margin: 0; font-size: 14px; color: #718096">
                            {{ $t('SystemUpgrade.Hours') }}</p>
                          </div>
                          <span style="font-size: 24px; color: #cbd5e0">
                            :</span>
                            <div style="text-align: center">
                              <p style="margin: 0; font-size: 32px; font-weight: 700; color: #1890ff">
                                {{ licenseRemainMinutes }}</p>
                                <p style="margin: 0; font-size: 14px; color: #718096">
                                  {{ $t('SystemUpgrade.Minutes') }}</p>
                                </div>
                              </div>
                            </div>
                          </template>
                          <a-spin :spinning="messageShowLoad">
                            <a-card>
                              <template v-if="remoteVersion==systemVersion">
                                <p style="font-size: 14px; line-height: 20px; font-weight: 600">
                                  {{ $t('SystemUpgrade.LastVersion') }}</p>
                                </template>
                                <template v-else>
                                  <p>
                                    <a-button type="dashed" @click="BeginUpgrade">
                                      {{ RemoteVersionDes }}</a-button>
                                    </p>
                                  </template>
                                  <template v-if="remoteVersion!=systemVersion">
                                    <div style="white-space: pre-wrap">
                                      {{ remoteVersionLog }}</div>
                                    </template>
                                    <p style="margin-top: 20px">
                                      <a-button style="margin-right: 10px" type="primary" icon="check" @click="OnlineUpgrade">
                                        {{ $t('SystemUpgrade.OnlineCheck') }}</a-button>
                                        <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
                                          <a-button type="default">
                                            <a-icon type="upload">
                                            </a-icon>
                                            {{ $t('SystemUpgrade.localUpgrade') }}</a-button>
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
import { fireUpgradeAlert } from "@/utils/modules/UpgradeAlert";
export default defineLooseComponent({
  name: "SystemParams",
  data: function(this: any) {
    return {
      currentVersionDes: "",
      RemoteVersionDes: "",
      remoteVersion: "",
      localUpgradeUrl: routes.LOCALUPGRADE,
      remoteDate: "",
      remoteVersionLog: "",
      remoteIsBete: false,
      messageShowLoad: false,
      licenseRemainDays: 0,
      licenseRemainHours: 0,
      licenseRemainMinutes: 0,
      licenseStatus: "",
      IsAuthLimit: false,
      IsAuthTimeLimit: false
    };
  },
  components: {},
  created: function(this: any) {
    this.currentVersionDes = this.$t("SystemUpgrade.Version") + ":" + this.systemVersion + "  (" + (this.versionBete ? this.$t("SystemUpgrade.BeteVersion") : this.$t("SystemUpgrade.RCVersion")) + ")    " + this.$t("SystemUpgrade.VersionDate") + ":" + this.versionDate + "    (x64)";
    this.OnlineUpgrade();
    this.GetSystemParams();
  },
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["isMobile", "theme", "layout", "footerLinks", "systemName", "copyright", "fixedHeader", "fixedSideBar", "fixedTabs", "versionDate", "versionBete", "systemVersion"])), {}, {
    systemLogo: function(this: any) {
      return this.$store.state.setting.SystemLogo;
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
        responseSecondary.data.code == 0 ? (componentInstanceSecondary.remoteVersion = responseSecondary.data.Result.currentVersion, componentInstanceSecondary.remoteIsBete = responseSecondary.data.Result.IsBete, componentInstanceSecondary.remoteDate = responseSecondary.data.Result.versionData, componentInstanceSecondary.remoteVersionLog = responseSecondary.data.Result.currentVersionDescribeCH, componentInstanceSecondary.RemoteVersionDes = componentInstanceSecondary.$t("SystemUpgrade.RemoteVersion") + ":" + componentInstanceSecondary.remoteVersion + " (" + (componentInstanceSecondary.remoteIsBete ? componentInstanceSecondary.$t("SystemUpgrade.BeteVersion") : componentInstanceSecondary.$t("SystemUpgrade.RCVersion")) + ") " + componentInstanceSecondary.$t("SystemUpgrade.VersionDate") + ":" + componentInstanceSecondary.remoteDate + " (x64)", componentInstanceSecondary.remoteVersion != componentInstanceSecondary.systemVersion && fireUpgradeAlert({
          title: componentInstanceSecondary.$t("SystemUpgrade.HaveNewVersion"),
          text: componentInstanceSecondary.RemoteVersionDes,
          html: "<div style=\"white-space: pre-wrap;text-align:left\" >" + componentInstanceSecondary.RemoteVersionDes + "\n\n" + componentInstanceSecondary.$t("SystemUpgrade.UpgradeLogger") + "\n" + componentInstanceSecondary.remoteVersionLog + "</div>",
          icon: "success",
          showCancelButton: true,
          cancelButtonText: componentInstanceSecondary.$t("SystemUpgrade.ConfirmCancel"),
          confirmButtonText: componentInstanceSecondary.$t("SystemUpgrade.BeginUpgrade"),
          preConfirm: function(this: any) {
            componentInstanceSecondary.BeginUpgrade();
          }
        })) : componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("SystemUpgrade.OnlineCheckError"));
        componentInstanceSecondary.messageShowLoad = false;
      }).catch(function(this: any, itemValue?: any) {
        componentInstanceSecondary.messageShowLoad = false;
        componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("loginPage.serverError"), 3);
      });
    },
    localUpgradeCharge: function(this: any, fileValue?: any) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 0 ? (this.$message.success("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.BeginUpgradeLoading")), this.OnlineUpgrade()) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else {
        if ("uploading" === fileValue.file.status) {}else "error" === fileValue.file.status && (this.$message.loading(this.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function(this: any) {
          location.reload();
        }, 10000));
      }
      this.messageShowLoad = false;
    },
    GetSystemParams: function(this: any) {
      var componentInstanceTertiary = this;
      systemApi.getSystemParams().then(function(this: any, responseTertiary?: any) {
        componentInstanceTertiary.licenseRemainDays = responseTertiary.data.list.AuthRemainingTimeDays;
        componentInstanceTertiary.licenseRemainHours = responseTertiary.data.list.AuthRemainingTimeHours;
        componentInstanceTertiary.licenseRemainMinutes = responseTertiary.data.list.AuthRemainingTimeMinutes;
        componentInstanceTertiary.IsAuthLimit = responseTertiary.data.list.IsAuthLimit;
        componentInstanceTertiary.IsAuthTimeLimit = responseTertiary.data.list.IsAuthTimeLimit;
      }).catch(function(this: any, currentValue?: any) {});
    }
  }
});
</script>
<style src="@/styles/views/auth/SystemAuth.css"></style>
