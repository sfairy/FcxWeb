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

<script>import * as userAuthApi from "@/api/services/UserAuthApi";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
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
    formatDate: function (fieldValueSecondary) {
      return dateFormat.formatDateTimeValue(fieldValueSecondary, "yyyy-MM-dd hh:mm:ss");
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
      var componentInstanceSecondary = this;
      componentInstanceSecondary.messageShowLoad = true;
      userAuthApi.createAccessToken({}).then(function (currentValue) {
        componentInstanceSecondary.SystemTokenList();
      }).finally(function (fieldValue) {
        componentInstanceSecondary.messageShowLoad = false;
        componentInstanceSecondary.refIconLoading = false;
      });
    },
    TokenDel: function (accessTokenValue) {
      var componentInstanceTertiary = this,
        accesstokenRecord = {
          accesstoken: accessTokenValue.AccessToken
        };
      componentInstanceTertiary.messageShowLoad = true;
      userAuthApi.delAccessToken(accesstokenRecord).then(function (entryValue) {
        componentInstanceTertiary.SystemTokenList();
      }).finally(function (dataValue) {
        componentInstanceTertiary.messageShowLoad = false;
        componentInstanceTertiary.refIconLoading = false;
      });
    }
  }
};</script>
<style>
.week-mode[data-v-5acc47fa]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-5acc47fa]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-5acc47fa]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-5acc47fa]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-5acc47fa]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-5acc47fa],.ant-select-dropdown-menu[data-v-5acc47fa],.ant-select-tree[data-v-5acc47fa]{-ms-overflow-style:none}.ant-cascader-menu[data-v-5acc47fa]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-5acc47fa]::-webkit-scrollbar,.ant-select-tree[data-v-5acc47fa]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-5acc47fa]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-5acc47fa]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-5acc47fa]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-5acc47fa]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-5acc47fa]::-webkit-scrollbar-track,.ant-select-tree[data-v-5acc47fa]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-5acc47fa]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-5acc47fa]::-webkit-scrollbar-button,.ant-select-tree[data-v-5acc47fa]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-5acc47fa]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-5acc47fa]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-5acc47fa]{pointer-events:none}#nprogress .bar[data-v-5acc47fa]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-5acc47fa]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-5acc47fa]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-5acc47fa]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-5acc47fa .4s linear infinite;animation:nprogress-spinner-5acc47fa .4s linear infinite}.nprogress-custom-parent[data-v-5acc47fa]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-5acc47fa],.nprogress-custom-parent #nprogress .spinner[data-v-5acc47fa]{position:absolute}@-webkit-keyframes nprogress-spinner-5acc47fa{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-5acc47fa{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.operator[data-v-5acc47fa]{margin-bottom:18px}[data-v-5acc47fa] .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}[data-v-5acc47fa] .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}[data-v-5acc47fa] .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}
</style>
