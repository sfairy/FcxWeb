<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="safety" @click="TokenAdd">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event51) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" :tip="$t(&quot;account.settings.basic.loading&quot;)" style="padding: 1px">
        <a-table rowKey="ID" :pagination="pagination" :columns="columns" :data-source="TokenList">
          <template v-for="(event61, event62) in columns">
            <template>
              <span :key="event62">
                {{ $t(event61.slotName) }}</span>
              </template>
            </template>
            <template #CreatedAt="slotProps">
              <div>
                {{ " "+formatDate(slotProps)+" " }}</div>
              </template>
              <template #action="slotProps">
                <div>
                  <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event59) => (TokenDel(slotIndex))">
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

<script>import * as module_10 from "@/constants/modules/93d6.js";
import * as module_11 from "@/utils/modules/cf45.js";
import * as module_13 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_fa61 from "@/constants/modules/fa61.js";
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
    formatDate: function (param23) {
      return module_11.a(param23, "yyyy-MM-dd hh:mm:ss");
    }
  },
  methods: {
    refresh: function () {
      this.refIconLoading = true;
      this.SystemTokenList();
    },
    SystemTokenList: function () {
      var vm25 = this;
      vm25.TokenList = [];
      this.messageShowLoad = true;
      module_10.d().then(function (param27) {
        param27.data.code == 0 && (vm25.TokenList = param27.data.list);
      }).finally(function (param29) {
        vm25.messageShowLoad = false;
        vm25.refIconLoading = false;
      });
    },
    TokenAdd: function () {
      var vm31 = this;
      vm31.messageShowLoad = true;
      module_10.b({}).then(function (param33) {
        vm31.SystemTokenList();
      }).finally(function (param35) {
        vm31.messageShowLoad = false;
        vm31.refIconLoading = false;
      });
    },
    TokenDel: function (param37) {
      var vm38 = this,
        record39 = {
          accesstoken: param37.AccessToken
        };
      vm38.messageShowLoad = true;
      module_10.c(record39).then(function (param43) {
        vm38.SystemTokenList();
      }).finally(function (param45) {
        vm38.messageShowLoad = false;
        vm38.refIconLoading = false;
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-459c19b3.css"></style>
