<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="safety" @click="TokenAdd">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" :tip="$t('account.settings.basic.loading')">
        <a-table rowKey="ID" :pagination="pagination" :columns="columns" :data-source="TokenList">
          <template v-for="(item, index) in columns">
            <template :slot="item.slotName">
              <span :key="index">
                {{ $t(item.slotName) }}</span>
              </template>
            </template>
            <template #CreatedAt="slotScope">
              <div>
                {{ slotScope | formatDate }}</div>
              </template>
              <template #action="slotScope, slotData">
                <div>
                  <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="TokenDel(slotData)">
                    <a-icon style="color: red" type="question-circle-o" slot="icon">
                    </a-icon>
                    <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                    </a-icon>
                    <a style="color: #eb2f96">
                      {{ $t('dataModel.delete') }}</a>
                    </a-popconfirm>
                  </div>
                </template>
              </a-table>
            </a-spin>
          </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as userAuthApi from "@/api/services/UserAuthApi";
import * as dateFormat from "@/utils/modules/DateFormat";
export default defineLooseComponent({
  name: "ApiToken",
  data: function(this: any) {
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
  created: function(this: any) {
    this.SystemTokenList();
  },
  activated: function(this: any) {
    this._hasBeenActivated && this.SystemTokenList();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function(this: any, fieldValueSecondary?: any) {
      return dateFormat.formatDateTimeValue(fieldValueSecondary, "yyyy-MM-dd hh:mm:ss");
    }
  },
  methods: {
    refresh: function(this: any) {
      this.refIconLoading = true;
      this.SystemTokenList();
    },
    SystemTokenList: function(this: any) {
      var componentInstance = this;
      componentInstance.TokenList = [];
      this.messageShowLoad = true;
      userAuthApi.getAccessTokenList().then(function(this: any, response?: any) {
        response.data.code == 0 && (componentInstance.TokenList = response.data.list);
      }).finally(function(this: any) {
        componentInstance.messageShowLoad = false;
        componentInstance.refIconLoading = false;
      });
    },
    TokenAdd: function(this: any) {
      var componentInstanceSecondary = this;
      componentInstanceSecondary.messageShowLoad = true;
      userAuthApi.createAccessToken({}).then(function(this: any, currentValue?: any) {
        componentInstanceSecondary.SystemTokenList();
      }).finally(function(this: any) {
        componentInstanceSecondary.messageShowLoad = false;
        componentInstanceSecondary.refIconLoading = false;
      });
    },
    TokenDel: function(this: any, accessTokenValue?: any) {
      var componentInstanceTertiary = this,
        accesstokenRecord: Record<string, any> = {
          accesstoken: accessTokenValue.AccessToken
        };
      componentInstanceTertiary.messageShowLoad = true;
      userAuthApi.delAccessToken(accesstokenRecord).then(function(this: any, entryValue?: any) {
        componentInstanceTertiary.SystemTokenList();
      }).finally(function(this: any) {
        componentInstanceTertiary.messageShowLoad = false;
        componentInstanceTertiary.refIconLoading = false;
      });
    }
  }
});
</script>
<style src="@/styles/views/auth/AccessToken.css"></style>
