<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="safety" @click="TokenAdd">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(clickEvent) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" :tip="$t('account.settings.basic.loading')" style="padding: 1px">
        <a-table rowKey="ID" :pagination="pagination" :columns="columns" :data-source="TokenList">
          <template v-for="(vforEvent, vforEvent2) in columns">
            <template>
              <span :key="vforEvent2">
                {{ $t(vforEvent.slotName) }}</span>
              </template>
            </template>
            <template #CreatedAt="slotScope">
              <div>
                {{ " "+formatDate(slotScope)+" " }}</div>
              </template>
              <template #action="slotScope">
                <div>
                  <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="(confirmEvent) => (TokenDel(slotData))">
                    <a-icon slot="icon" type="question-circle-o" style="color: red">
                    </a-icon>
                    <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                    </a-icon>
                    <a style="color: #eb2f96">
                      {{ $t("dataModel.delete") }}</a>
                    </a-popconfirm>
                  </div>
                </template>
              </a-table>
            </a-spin>
          </a-card>
</template>

<script>import * as userAuthApi from "@/api/services/userAuthApi.js";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "ApiToken",
  data: function () {
    return {
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      TokenList: [],
      refIconLoading: false,
      messageShowLoad: false,
      columns: [{
        width: "8%",
        slotName: "dataModel.modelTableIndex",
        scopedSlots: {
          customRender: "serial",
          title: "dataModel.modelTableIndex"
        },
        dataIndex: "ID"
      }, {
        width: "65%",
        slotName: "account.settings.token.token",
        scopedSlots: {
          customRender: "AccessToken",
          title: "account.settings.token.token"
        },
        dataIndex: "AccessToken"
      }, {
        slotName: "account.settings.token.CreateDate",
        width: "15%",
        scopedSlots: {
          customRender: "CreatedAt",
          title: "account.settings.token.CreateDate"
        },
        dataIndex: "CreatedAt"
      }, {
        slotName: "dataModel.modelTableOpt",
        scopedSlots: {
          customRender: "action",
          title: "dataModel.modelTableOpt"
        }
      }]
    };
  },
  created: function () {
    this.SystemTokenList();
  },
  activated: function () {
    this._hasBeenActivated && this.SystemTokenList();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function (value) {
      return dateFormat.formatDateTimeValue(value, "yyyy-MM-dd hh:mm:ss");
    }
  },
  methods: {
    refresh: function () {
      this.refIconLoading = true;
      this.SystemTokenList();
    },
    SystemTokenList: function () {
      var componentInstance = this;
      componentInstance.TokenList = [];
      this.messageShowLoad = true;
      userAuthApi.getAccessTokenList().then(function (response) {
        response.data.code == 0 && (componentInstance.TokenList = response.data.list);
      }).finally(function (itemValue) {
        componentInstance.messageShowLoad = false;
        componentInstance.refIconLoading = false;
      });
    },
    TokenAdd: function () {
      var componentInstance2 = this;
      componentInstance2.messageShowLoad = true;
      userAuthApi.createAccessToken({}).then(function (currentValue) {
        componentInstance2.SystemTokenList();
      }).finally(function (fieldValue) {
        componentInstance2.messageShowLoad = false;
        componentInstance2.refIconLoading = false;
      });
    },
    TokenDel: function (accessTokenValue) {
      var componentInstance3 = this,
        accesstokenRecord = {
          accesstoken: accessTokenValue.AccessToken
        };
      componentInstance3.messageShowLoad = true;
      userAuthApi.delAccessToken(accesstokenRecord).then(function (entryValue) {
        componentInstance3.SystemTokenList();
      }).finally(function (dataValue) {
        componentInstance3.messageShowLoad = false;
        componentInstance3.refIconLoading = false;
      });
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-459c19b3.css"></style>
