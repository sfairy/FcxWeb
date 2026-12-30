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
    <template v-if="IsAuthTimeLimit">
      <div style="margin: 16px 0; padding: 20px; background: #fff5f5; border-radius: 8px; border: 1px solid #ffccc7">
        <div style="display: flex; align-items: center">
          <a-icon type="exclamation-circle" style="color: #ff4d4f; font-size: 20px; margin-right: 10px">
          </a-icon>
          <div>
            <h4 style="margin: 0 0 8px 0; font-size: 15px; font-weight: 600; color: #2d3748">
              {{ " "+$t("SystemUpgrade.AuthExpiredTitle")+" " }}</h4>
              <p style="margin: 0; font-size: 14px; color: #e53e3e">
                {{ " "+$t("SystemUpgrade.AuthExpiredDesc")+" " }}</p>
              </div>
            </div>
          </div>
        </template>
        <template v-else>
        </template>
        <template v-if="IsAuthLimit&&!IsAuthTimeLimit">
          <div style="margin: 16px 0; padding: 20px; background: #f0f7ff; border-radius: 8px; border: 1px solid #dee2e6">
            <div style="display: flex; align-items: center; margin-bottom: 16px">
              <a-icon type="clock-circle" style="color: #40a9ff; font-size: 20px; margin-right: 10px">
              </a-icon>
              <h4 style="margin: 0; font-size: 15px; font-weight: 600; color: #2d3748">
                {{ " "+$t("SystemUpgrade.RemainingLicenseTime")+" " }}</h4>
              </div>
              <div style="display: flex; gap: 30px; align-items: center">
                <div style="text-align: center">
                  <p style="margin: 0; font-size: 32px; font-weight: 700; color: #1890ff">
                    {{ " "+licenseRemainDays+" " }}</p>
                    <p style="margin: 0; font-size: 14px; color: #718096">
                      {{ " "+$t("SystemUpgrade.Days")+" " }}</p>
                    </div>
                    <span style="font-size: 24px; color: #cbd5e0">
                      :</span>
                      <div style="text-align: center">
                        <p style="margin: 0; font-size: 32px; font-weight: 700; color: #1890ff">
                          {{ " "+licenseRemainHours+" " }}</p>
                          <p style="margin: 0; font-size: 14px; color: #718096">
                            {{ " "+$t("SystemUpgrade.Hours")+" " }}</p>
                          </div>
                          <span style="font-size: 24px; color: #cbd5e0">
                            :</span>
                            <div style="text-align: center">
                              <p style="margin: 0; font-size: 32px; font-weight: 700; color: #1890ff">
                                {{ " "+licenseRemainMinutes+" " }}</p>
                                <p style="margin: 0; font-size: 14px; color: #718096">
                                  {{ " "+$t("SystemUpgrade.Minutes")+" " }}</p>
                                </div>
                              </div>
                            </div>
                          </template>
                          <template v-else>
                          </template>
                          <a-spin :spinning="messageShowLoad">
                            <a-card>
                              <template v-if="remoteVersion==systemVersion">
                                <p style="font-size: 14px; line-height: 20px; font-weight: 600">
                                  {{ $t("SystemUpgrade.LastVersion") }}</p>
                                </template>
                                <template v-else>
                                  <p>
                                    <a-button type="dashed" @click="BeginUpgrade">
                                      {{ " "+RemoteVersionDes }}</a-button>
                                    </p>
                                  </template>
                                  <template v-if="remoteVersion!=systemVersion">
                                    <div style="white-space: pre-wrap">
                                      {{ " "+remoteVersionLog+" " }}</div>
                                    </template>
                                    <template v-else>
                                    </template>
                                    <p style="margin-top: 20px">
                                      <a-button type="primary" icon="check" style="margin-right: 10px" @click="OnlineUpgrade">
                                        {{ " "+$t("SystemUpgrade.OnlineCheck")+" " }}</a-button>
                                        <a-upload name="file" :multiple="false" :action="localUpgradeUrl" :showUploadList="false" :beforeUpload="beforeUpload" @change="localUpgradeCharge">
                                          <a-button type="default">
                                            <a-icon type="upload">
                                            </a-icon>
                                            {{ " "+$t("SystemUpgrade.localUpgrade")+" " }}</a-button>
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
import { fireUpgradeAlert } from "@/utils/modules/upgradeAlert.js";
export default {
  name: "SystemParams",
  data: function () {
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
  created: function () {
    this.currentVersionDes = this.$t("SystemUpgrade.Version") + ":" + this.systemVersion + "  (" + (this.versionBete ? this.$t("SystemUpgrade.BeteVersion") : this.$t("SystemUpgrade.RCVersion")) + ")    " + this.$t("SystemUpgrade.VersionDate") + ":" + this.versionDate + "    (x64)";
    this.OnlineUpgrade();
    this.GetSystemParams();
  },
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["isMobile", "theme", "layout", "footerLinks", "systemName", "copyright", "fixedHeader", "fixedSideBar", "fixedTabs", "versionDate", "versionBete", "systemVersion"])), {}, {
    systemLogo: function () {
      return this.$store.state.setting.SystemLogo;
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
        response3.data.code == 0 ? (componentInstance2.remoteVersion = response3.data.Result.currentVersion, componentInstance2.remoteIsBete = response3.data.Result.IsBete, componentInstance2.remoteDate = response3.data.Result.versionData, componentInstance2.remoteVersionLog = response3.data.Result.currentVersionDescribeCH, componentInstance2.RemoteVersionDes = componentInstance2.$t("SystemUpgrade.RemoteVersion") + ":" + componentInstance2.remoteVersion + " (" + (componentInstance2.remoteIsBete ? componentInstance2.$t("SystemUpgrade.BeteVersion") : componentInstance2.$t("SystemUpgrade.RCVersion")) + ") " + componentInstance2.$t("SystemUpgrade.VersionDate") + ":" + componentInstance2.remoteDate + " (x64)", componentInstance2.remoteVersion != componentInstance2.systemVersion && fireUpgradeAlert({
          title: componentInstance2.$t("SystemUpgrade.HaveNewVersion"),
          text: componentInstance2.RemoteVersionDes,
          html: "<div style=\"white-space: pre-wrap;text-align:left\" >" + componentInstance2.RemoteVersionDes + "\n\n" + componentInstance2.$t("SystemUpgrade.UpgradeLogger") + "\n" + componentInstance2.remoteVersionLog + "</div>",
          icon: "success",
          showCancelButton: true,
          cancelButtonText: componentInstance2.$t("SystemUpgrade.ConfirmCancel"),
          confirmButtonText: componentInstance2.$t("SystemUpgrade.BeginUpgrade"),
          preConfirm: function () {
            componentInstance2.BeginUpgrade();
          }
        })) : componentInstance2.$message.error(componentInstance2.$t("SystemUpgrade.OnlineCheckError"));
        componentInstance2.messageShowLoad = false;
      }).catch(function (itemValue) {
        componentInstance2.messageShowLoad = false;
        componentInstance2.$message.error(componentInstance2.$t("loginPage.serverError"), 3);
      });
    },
    localUpgradeCharge: function (fileValue) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === fileValue.file.status) {
        var responseValue = fileValue.file.response;
        this.$message.destroy();
        responseValue.Code == 0 ? (this.$message.success("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.BeginUpgradeLoading")), this.OnlineUpgrade()) : -2 == responseValue.Code ? this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileError")) : this.$message.error("".concat(fileValue.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else {
        if ("uploading" === fileValue.file.status) ;else "error" === fileValue.file.status && (this.$message.loading(this.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function () {
          location.reload();
        }, 10000));
      }
      this.messageShowLoad = false;
    },
    GetSystemParams: function () {
      var componentInstance3 = this;
      systemApi.getSystemParams().then(function (response4) {
        componentInstance3.licenseRemainDays = response4.data.list.AuthRemainingTimeDays;
        componentInstance3.licenseRemainHours = response4.data.list.AuthRemainingTimeHours;
        componentInstance3.licenseRemainMinutes = response4.data.list.AuthRemainingTimeMinutes;
        componentInstance3.IsAuthLimit = response4.data.list.IsAuthLimit;
        componentInstance3.IsAuthTimeLimit = response4.data.list.IsAuthTimeLimit;
      }).catch(function (currentValue) {});
    }
  }
};</script>
<style src="@/styles/chunks/chunk-775e92b5.css"></style>
