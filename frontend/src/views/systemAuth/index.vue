<template>
<a-card :title="$t(&quot;SystemUpgrade.about&quot;)" :headStyle="{&quot;font-size&quot;:&quot;20px&quot;,&quot;font-weight&quot;:600}">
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

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_10 from "@/constants/modules/5530.js";
import * as module_11 from "@/constants/modules/1d40.js";
import * as module_12 from "@/constants/modules/2f62.js";
import * as module_13 from "@/constants/routes.js";
import * as module_14 from "@/constants/modules/3dd1.js";
import * as module_16 from "@/constants/modules/89fe.js";
import * as module_17 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_4524 from "@/constants/modules/4524.js";
const local15 = __interopDefault(module_14);
export default {
  name: "SystemParams",
  data: function () {
    return {
      currentVersionDes: "",
      RemoteVersionDes: "",
      remoteVersion: "",
      localUpgradeUrl: module_13.LOCALUPGRADE,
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
  computed: module_10.a(module_10.a({}, module_12.e("setting", ["isMobile", "theme", "layout", "footerLinks", "systemName", "copyright", "fixedHeader", "fixedSideBar", "fixedTabs", "versionDate", "versionBete", "systemVersion"])), {}, {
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
      var vm31 = this;
      this.$confirm({
        title: this.$t("SystemUpgrade.UpgradeConfirm"),
        content: this.$t("SystemUpgrade.UpgradeContent"),
        okText: this.$t("SystemUpgrade.ConfirmUpgrade"),
        cancelText: this.$t("SystemUpgrade.ConfirmCancel"),
        onOk: function () {
          vm31.$message.loading(vm31.$t("SystemUpgrade.BeginUpgradeLoading"), 0);
          module_11.a().then(function (param33) {
            vm31.$message.destroy();
            param33.data.code == 0 ? (vm31.remoteVersion = param33.data.Result.currentVersion, vm31.remoteIsBete = param33.data.Result.IsBete, vm31.remoteDate = param33.data.Result.versionData, vm31.remoteVersionLog = param33.data.Result.currentVersionDescribeCH, vm31.RemoteVersionDes = vm31.$t("SystemUpgrade.RemoteVersion") + ":" + vm31.remoteVersion + "  (" + (vm31.remoteIsBete ? vm31.$t("SystemUpgrade.BeteVersion") : vm31.$t("SystemUpgrade.RCVersion")) + ")    " + vm31.$t("SystemUpgrade.VersionDate") + ":" + vm31.remoteDate + "    (x64)") : param33.data.code == 4006 ? vm31.$message.error(vm31.$t("SystemUpgrade.OnlineCheckNoAuth")) : vm31.$message.error(vm31.$t("SystemUpgrade.OnlineCheckError"));
            setTimeout(function () {
              vm31.$message.destroy();
            }, 5000);
            vm31.messageShowLoad = false;
          }).catch(function (param35) {
            vm31.messageShowLoad = false;
            vm31.$message.success(vm31.$t("SystemUpgrade.BeginUpgradeLoading"));
            setTimeout(function () {
              location.reload();
            }, 10000);
          });
        }
      });
    },
    OnlineUpgrade: function () {
      var vm37 = this,
        record38 = {
          DebugEnable: this.DebugEnable
        };
      this.messageShowLoad = true;
      module_11.I(record38).then(function (param41) {
        param41.data.code == 0 ? (vm37.remoteVersion = param41.data.Result.currentVersion, vm37.remoteIsBete = param41.data.Result.IsBete, vm37.remoteDate = param41.data.Result.versionData, vm37.remoteVersionLog = param41.data.Result.currentVersionDescribeCH, vm37.RemoteVersionDes = vm37.$t("SystemUpgrade.RemoteVersion") + ":" + vm37.remoteVersion + " (" + (vm37.remoteIsBete ? vm37.$t("SystemUpgrade.BeteVersion") : vm37.$t("SystemUpgrade.RCVersion")) + ") " + vm37.$t("SystemUpgrade.VersionDate") + ":" + vm37.remoteDate + " (x64)", vm37.remoteVersion != vm37.systemVersion && local15.a.fire({
          title: vm37.$t("SystemUpgrade.HaveNewVersion"),
          text: vm37.RemoteVersionDes,
          html: "<div style=\"white-space: pre-wrap;text-align:left\" >" + vm37.RemoteVersionDes + "\n\n" + vm37.$t("SystemUpgrade.UpgradeLogger") + "\n" + vm37.remoteVersionLog + "</div>",
          icon: "success",
          showCancelButton: true,
          cancelButtonText: vm37.$t("SystemUpgrade.ConfirmCancel"),
          confirmButtonText: vm37.$t("SystemUpgrade.BeginUpgrade"),
          preConfirm: function () {
            vm37.BeginUpgrade();
          }
        })) : vm37.$message.error(vm37.$t("SystemUpgrade.OnlineCheckError"));
        vm37.messageShowLoad = false;
      }).catch(function (param43) {
        vm37.messageShowLoad = false;
        vm37.$message.error(vm37.$t("loginPage.serverError"), 3);
      });
    },
    localUpgradeCharge: function (param45) {
      if (this.dataSource = [], this.messageShowLoad = true, "done" === param45.file.status) {
        var local46 = param45.file.response;
        this.$message.destroy();
        local46.Code == 0 ? (this.$message.success("".concat(param45.file.name, " ") + this.$t("SystemUpgrade.BeginUpgradeLoading")), this.OnlineUpgrade()) : -2 == local46.Code ? this.$message.error("".concat(param45.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileError")) : this.$message.error("".concat(param45.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else {
        if ("uploading" === param45.file.status) ;else "error" === param45.file.status && (this.$message.loading(this.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function () {
          location.reload();
        }, 10000));
      }
      this.messageShowLoad = false;
    },
    GetSystemParams: function () {
      var vm49 = this;
      module_11.D().then(function (param51) {
        vm49.licenseRemainDays = param51.data.list.AuthRemainingTimeDays;
        vm49.licenseRemainHours = param51.data.list.AuthRemainingTimeHours;
        vm49.licenseRemainMinutes = param51.data.list.AuthRemainingTimeMinutes;
        vm49.IsAuthLimit = param51.data.list.IsAuthLimit;
        vm49.IsAuthTimeLimit = param51.data.list.IsAuthTimeLimit;
      }).catch(function (param53) {});
    }
  }
};</script>
<style src="@/styles/chunks/chunk-775e92b5.css"></style>
