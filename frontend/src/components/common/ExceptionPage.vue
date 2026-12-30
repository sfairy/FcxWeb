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
            {{ $t("exception.backHome") }}</a-button>
          </div>
        </div>
      </div>
</template>

<script>import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
var resultRecord = {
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
export default {
  name: "ExceptionPage",
  props: ["type", "homeRoute"],
  data: function () {
    return {
      config: resultRecord
    };
  },
  methods: {
    backHome: function () {
      this.homeRoute && this.$router.push(this.homeRoute);
      this.$emit("backHome", this.type);
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-59ad5f95.css"></style>
