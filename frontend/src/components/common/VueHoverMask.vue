<template>
<div class="vue-hover-mask">
  <slot name="default"/>
  <span class="vue-hover-mask_action" @click="handleClick">
    <slot name="action"/>
  </span>
</div>
</template>

<script>import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "VueHoverMask",
  methods: {
    handleClick: function () {
      this.$emit("click");
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-6d812022.css */
.vue-hover-mask {
  overflow: hidden;
  position: relative;
  line-height: 1;
  background-color: #fff;
  border-radius: 6px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  display: inline-block;
  font-size: 0;
  vertical-align: middle;
}
.vue-hover-mask_action {
  position: absolute;
  width: 100%;
  height: 100%;
  left: 0;
  top: 0;
  cursor: pointer;
  text-align: center;
  color: #fff;
  opacity: 0;
  font-size: 20px;
  z-index: 1;
  background-color: rgba(0, 0, 0, 0.4);
  -webkit-transition: opacity 0.3s;
  transition: opacity 0.3s;
}
.vue-hover-mask_action:after {
  display: inline-block;
  content: "";
  height: 100%;
  vertical-align: middle;
}
.vue-hover-mask_action:hover {
  opacity: 1;
}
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
  -webkit-animation: nprogress-spinner-679534e3 0.4s linear infinite;
  animation: nprogress-spinner-679534e3 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-679534e3 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-679534e3 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.display-model-page {
  min-height: calc(100vh - 156px);
  padding: 8px 10px 12px;
  background: #f5f7fa;
}
.display-model-list-card {
  min-height: 464px;
  overflow: hidden;
  border: 1px solid #e4eaf1 !important;
  border-radius: 8px !important;
  background: #fff;
  -webkit-box-shadow: 0 3px 14px rgba(23, 35, 44, 0.04) !important;
  box-shadow: 0 3px 14px rgba(23, 35, 44, 0.04) !important;
}
.display-model-list-card > .ant-card-head {
  min-height: 52px;
  padding: 0 20px;
  background: #fff !important;
  border-bottom: 1px solid #e4eaf1 !important;
}
.display-model-list-card > .ant-card-head .ant-card-head-title {
  position: relative;
  padding: 15px 0 15px 12px;
  color: #1f2933;
  font-size: 16px;
  font-weight: 700;
}
.display-model-list-card > .ant-card-head .ant-card-head-title:before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  width: 3px;
  height: 16px;
  border-radius: 2px;
  background: #13c2c2;
  -webkit-transform: translateY(-50%);
  transform: translateY(-50%);
}
.display-model-list-card > .ant-card-head .ant-card-extra {
  padding: 10px 0;
}
.display-model-list-card > .ant-card-body {
  min-height: 398px;
  padding: 16px 20px 24px;
}
.display-model-list-card .ant-list-item {
  padding: 0 0 18px;
}
.display-model-card {
  width: 300px;
  overflow: hidden;
  border: 1px solid #e4eaf1 !important;
  border-radius: 8px !important;
  background: #fff;
  -webkit-box-shadow: 0 2px 10px rgba(23, 35, 44, 0.04) !important;
  box-shadow: 0 2px 10px rgba(23, 35, 44, 0.04) !important;
  -webkit-transition: border-color 0.18s ease, -webkit-transform 0.18s ease, -webkit-box-shadow 0.18s ease;
  transition: border-color 0.18s ease, -webkit-transform 0.18s ease, -webkit-box-shadow 0.18s ease;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease, -webkit-transform 0.18s ease,
    -webkit-box-shadow 0.18s ease;
}
.display-model-card:hover {
  border-color: #8bdede !important;
  -webkit-box-shadow: 0 6px 18px rgba(23, 35, 44, 0.08) !important;
  box-shadow: 0 6px 18px rgba(23, 35, 44, 0.08) !important;
  -webkit-transform: translateY(-1px);
  transform: translateY(-1px);
}
.display-model-cover {
  display: block;
  width: 100%;
  height: 184px;
  -o-object-fit: cover;
  object-fit: cover;
  cursor: pointer;
  background: #f1f4f7;
}
.display-model-upload-mask {
  margin-top: 20%;
}
.display-model-upload-icon {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  color: #526170;
  font-size: 21px;
}
.display-model-upload-text {
  display: inline-block;
  margin-top: 8px;
  color: #fff;
  font-size: 14px;
}
#displayCard .ant-card-body {
  padding: 0;
  margin-top: 0;
  margin-bottom: 0;
  border-top: 1px solid #edf1f5;
}
.vue-hover-mask {
  border-radius: 8px 8px 0 0;
}
#displayCard .ant-card-meta-detail {
  min-height: 58px;
  margin: 0;
  padding: 11px 14px 10px;
}
#displayCard .ant-card-meta-detail > div:not(:last-child) {
  margin-bottom: 3px;
}
#displayCard .ant-card-meta-title {
  color: #17232c;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
}
#displayCard .ant-card-meta-description {
  color: #6b7785;
  font-size: 13px;
  line-height: 18px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
#displayCard .ant-card-head {
  min-height: 28px;
  margin-bottom: -1px;
  padding: 0 8px;
  color: #000;
  font-weight: 500;
  font-size: 13px;
  background-color: #fff;
  border-bottom: 1px solid #f0f0f0;
  border-radius: 2px 2px 0 0;
  zoom: 1;
}
.ant-card-actions {
  background: #fbfcfd;
  border-top: 1px solid #edf1f5;
}
#displayCard .ant-card-actions > li {
  margin: 8px 0;
}
#displayCard .display-model-action {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  gap: 4px;
  color: #526170;
  font-size: 13px !important;
  line-height: 20px;
  -webkit-transition: color 0.16s ease;
  transition: color 0.16s ease;
}
#displayCard .display-model-action:hover {
  color: #13c2c2;
}
#displayCard .display-model-action-muted {
  color: #6b7785;
}
</style>
