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

<script>import * as module_10 from "@/constants/modules/5530.js";
import * as module_11 from "@/constants/modules/1d40.js";
import * as module_12 from "@/constants/modules/2f62.js";
import * as module_13 from "@/constants/routes.js";
import * as module_14 from "@/constants/modules/89fe.js";
import * as module_15 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_a106 from "@/constants/modules/a106.js";
export default {
  name: "SystemParams",
  data: function () {
    return {
      currentVersionDes: "",
      RemoteVersionDes: "",
      remoteVersion: "",
      localUpgradeUrl: module_13.AUTHUPLOAD,
      remoteDate: "",
      remoteVersionLog: "",
      remoteIsBete: false,
      messageShowLoad: false
    };
  },
  components: {},
  created: function () {},
  computed: module_10.a(module_10.a({}, module_12.e("setting", ["isMobile", "theme", "layout", "footerLinks", "systemName", "copyright", "fixedHeader", "fixedSideBar", "fixedTabs", "versionDate", "versionBete", "systemVersion"])), {}, {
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
      var vm27 = this;
      this.$confirm({
        title: this.$t("SystemUpgrade.UpgradeConfirm"),
        content: this.$t("SystemUpgrade.UpgradeContent"),
        okText: this.$t("SystemUpgrade.ConfirmUpgrade"),
        cancelText: this.$t("SystemUpgrade.ConfirmCancel"),
        onOk: function () {
          vm27.$message.loading(vm27.$t("SystemUpgrade.BeginUpgradeLoading"), 0);
          module_11.a().then(function (param29) {
            vm27.$message.destroy();
            param29.data.code == 0 ? (vm27.remoteVersion = param29.data.Result.currentVersion, vm27.remoteIsBete = param29.data.Result.IsBete, vm27.remoteDate = param29.data.Result.versionData, vm27.remoteVersionLog = param29.data.Result.currentVersionDescribeCH, vm27.RemoteVersionDes = vm27.$t("SystemUpgrade.RemoteVersion") + ":" + vm27.remoteVersion + "  (" + (vm27.remoteIsBete ? vm27.$t("SystemUpgrade.BeteVersion") : vm27.$t("SystemUpgrade.RCVersion")) + ")    " + vm27.$t("SystemUpgrade.VersionDate") + ":" + vm27.remoteDate + "    (x64)") : param29.data.code == 4006 ? vm27.$message.error(vm27.$t("SystemUpgrade.OnlineCheckNoAuth")) : vm27.$message.error(vm27.$t("SystemUpgrade.OnlineCheckError"));
            setTimeout(function () {
              vm27.$message.destroy();
            }, 5000);
            vm27.messageShowLoad = false;
          }).catch(function (param31) {
            vm27.messageShowLoad = false;
            vm27.$message.success(vm27.$t("SystemUpgrade.BeginUpgradeLoading"));
            setTimeout(function () {
              location.reload();
            }, 10000);
          });
        }
      });
    },
    OnlineUpgrade: function () {
      var vm33 = this,
        record34 = {
          DebugEnable: this.DebugEnable
        };
      this.messageShowLoad = true;
      module_11.I(record34).then(function (param37) {
        param37.data.code == 0 ? (vm33.remoteVersion = param37.data.Result.currentVersion, vm33.remoteIsBete = param37.data.Result.IsBete, vm33.remoteDate = param37.data.Result.versionData, vm33.remoteVersionLog = param37.data.Result.currentVersionDescribeCH) : vm33.$message.error(vm33.$t("SystemUpgrade.OnlineCheckError"));
        vm33.messageShowLoad = false;
      }).catch(function (param39) {
        vm33.messageShowLoad = false;
        vm33.$message.error(vm33.$t("loginPage.serverError"), 3);
      });
    },
    localUpgradeCharge: function (param41) {
      this.dataSource = [];
      if (this.messageShowLoad = true, "done" === param41.file.status) {
        var local42 = param41.file.response;
        this.$message.destroy();
        local42.Code == 0 ? (this.$message.success("".concat(param41.file.name, " ") + this.$t("SystemUpgrade.AuthUploadLoading")), this.$store.state.setting.IsOEM = local42.Oem, window.location.reload()) : -2 == local42.Code ? this.$message.error("".concat(param41.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileError")) : this.$message.error("".concat(param41.file.name, " ") + this.$t("SystemUpgrade.UpgradeFileSaveError"));
      } else {
        if ("uploading" === param41.file.status) ;else "error" === param41.file.status && (this.$message.loading(this.$t("SystemUpgrade.BeginUpgradeLoading"), 0), setTimeout(function () {
          location.reload();
        }, 10000));
      }
      this.messageShowLoad = false;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4f23a5e4.css"></style>
