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

<script>import * as module_24 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_b46b from "@/constants/modules/b46b.js";
var record22 = {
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
      config: record22
    };
  },
  methods: {
    backHome: function () {
      this.homeRoute && this.$router.push(this.homeRoute);
      this.$emit("backHome", this.type);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-2c49214f.css"></style>
