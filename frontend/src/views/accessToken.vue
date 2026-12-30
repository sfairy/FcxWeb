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
<style>
/* 反编译自原项目编译样式 chunk-459c19b3.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-5acc47fa 0.4s linear infinite;
  animation: nprogress-spinner-5acc47fa 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-5acc47fa {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-5acc47fa {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.operator {
  margin-bottom: 18px;
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
</style>
