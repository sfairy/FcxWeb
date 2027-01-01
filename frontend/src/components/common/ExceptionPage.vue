<template>
<div class="exception-page">
  <div class="img">
    <img :src="config[type].img"/>
  </div>
  <div class="content">
    <h1>
      {{ config[type].title }}</h1>
      <div class="desc">
        {{ $t(config[type].descKey) }}</div>
        <div class="action">
          <a-button type="primary" @click="backHome">
            {{ $t('exception.backHome') }}</a-button>
          </div>
        </div>
      </div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
var resultRecord: Record<string, any> = {
  403: {
    img: "https://gw.alipayobjects.com/zos/rmsportal/wZcnGqRDyhPOEYFcZDnb.svg",
    title: "403",
    descKey: "exception.forbidden"
  },
  404: {
    img: "https://gw.alipayobjects.com/zos/rmsportal/KpnpchXsobRgLElEozzI.svg",
    title: "404",
    descKey: "exception.notFound"
  },
  500: {
    img: "https://gw.alipayobjects.com/zos/rmsportal/RVRUAYdCGeYNBWoKiIwB.svg",
    title: "500",
    descKey: "exception.serverError"
  }
};
export default defineLooseComponent({
  name: "ExceptionPage",
  props: ["type", "homeRoute"],
  data: function(this: any) {
    return {
      config: resultRecord
    };
  },
  methods: {
    backHome: function(this: any) {
      this.homeRoute && this.$router.push(this.homeRoute);
      this.$emit("backHome", this.type);
    }
  }
});
</script>
<style>
.week-mode[data-v-5d3016bf]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-5d3016bf]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-5d3016bf]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-5d3016bf]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-5d3016bf]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-5d3016bf],.ant-select-dropdown-menu[data-v-5d3016bf],.ant-select-tree[data-v-5d3016bf]{-ms-overflow-style:none}.ant-cascader-menu[data-v-5d3016bf]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-5d3016bf]::-webkit-scrollbar,.ant-select-tree[data-v-5d3016bf]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-5d3016bf]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-5d3016bf]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-5d3016bf]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-5d3016bf]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-5d3016bf]::-webkit-scrollbar-track,.ant-select-tree[data-v-5d3016bf]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-5d3016bf]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-5d3016bf]::-webkit-scrollbar-button,.ant-select-tree[data-v-5d3016bf]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-5d3016bf]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-5d3016bf]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-5d3016bf]{pointer-events:none}#nprogress .bar[data-v-5d3016bf]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-5d3016bf]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-5d3016bf]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-5d3016bf]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-5d3016bf .4s linear infinite;animation:nprogress-spinner-5d3016bf .4s linear infinite}.nprogress-custom-parent[data-v-5d3016bf]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-5d3016bf],.nprogress-custom-parent #nprogress .spinner[data-v-5d3016bf]{position:absolute}@-webkit-keyframes nprogress-spinner-5d3016bf{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-5d3016bf{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.exception-page[data-v-5d3016bf]{border-radius:4px;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;background-color:#fff}.exception-page .img[data-v-5d3016bf]{padding-right:52px;zoom:1}.exception-page .img img[data-v-5d3016bf]{max-width:430px}.exception-page .content h1[data-v-5d3016bf]{color:#434e59;font-size:72px;font-weight:600;line-height:72px;margin-bottom:24px}.exception-page .content .desc[data-v-5d3016bf]{color:rgba(0,0,0,.45);font-size:20px;line-height:28px;margin-bottom:16px}
</style>
