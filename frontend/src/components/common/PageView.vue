<template>
<page-layout :desc="desc" :linkList="linkList">
  <template v-if="extraImage&&!isMobile">
    <div slot="extra" class="extraImg">
      <img :src="extraImage"/>
    </div>
  </template>
  <template v-else>
  </template>
  <page-toggle-transition :disabled="animate.disabled" :animate="animate.name" :direction="animate.direction">
    <router-view ref="page">
    </router-view>
  </page-toggle-transition>
</page-layout>
</template>

<script>import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as vuexHelpers from "vuex";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
import * as menuStorage from "@/utils/modules/menuStorage.js";
import * as pageToggleTransitionModule from "@/components/common/PageToggleTransition.js";
var componentOptions = {
    name: "PageHeader",
    props: {
      title: {
        type: [String, Boolean],
        required: false
      },
      breadcrumb: {
        type: Array,
        required: false
      },
      logo: {
        type: String,
        required: false
      },
      avatar: {
        type: String,
        required: false
      }
    },
    computed: extendsHelper({}, vuexHelpers.mapState("setting", ["layout", "showPageTitle", "pageWidth"])),
    mounted: function () {}
  },
  componentOptions2 = componentNormalizer.normalizeComponent(componentOptions, function () {
    var componentInstance = this,
      cValue = componentInstance._self._c;
    return cValue("div", {
      class: ["page-header", componentInstance.layout, componentInstance.pageWidth]
    }, [cValue("div", {
      staticClass: "page-header-wide"
    }, [cValue("div", {
      staticClass: "breadcrumb"
    }, [cValue("a-breadcrumb", componentInstance._l(componentInstance.breadcrumb, function (value, itemIndex) {
      return cValue("a-breadcrumb-item", {
        key: itemIndex
      }, [cValue("span", [componentInstance._v(componentInstance._s(value))])]);
    }), 1)], 1), cValue("div", {
      staticClass: "detail"
    }, [cValue("div", {
      staticClass: "main"
    }, [cValue("div", {
      staticClass: "row"
    }, [componentInstance.showPageTitle && componentInstance.title ? cValue("h1", {
      staticClass: "title"
    }, [componentInstance._v(componentInstance._s(componentInstance.title))]) : componentInstance._e(), cValue("div", {
      staticClass: "action"
    }, [componentInstance._t("action")], 2)]), cValue("div", {
      staticClass: "row"
    }, [this.$slots.content ? cValue("div", {
      staticClass: "content"
    }, [componentInstance.avatar ? cValue("div", {
      staticClass: "avatar"
    }, [cValue("a-avatar", {
      attrs: {
        src: componentInstance.avatar,
        size: 72
      }
    })], 1) : componentInstance._e(), componentInstance._t("content")], 2) : componentInstance._e(), this.$slots.extra ? cValue("div", {
      staticClass: "extra"
    }, [componentInstance._t("extra")], 2) : componentInstance._e()])])])])]);
  }, [], false, null, "1f76a225", null).exports,
  componentOptions3 = {
    name: "PageLayout",
    components: {
      PageHeader: componentOptions2
    },
    props: ["desc", "logo", "title", "avatar", "linkList", "extraImage"],
    data: function () {
      return {
        page: {},
        pageHeaderHeight: 0
      };
    },
    watch: {
      $route: function () {
        this.page = this.$route.meta.page;
      }
    },
    updated: function () {
      this._inactive || this.updatePageHeight();
    },
    activated: function () {
      this.updatePageHeight();
    },
    deactivated: function () {
      this.updatePageHeight(0);
    },
    mounted: function () {
      this.updatePageHeight();
    },
    created: function () {
      this.page = this.$route.meta.page;
    },
    beforeDestroy: function () {
      this.updatePageHeight(0);
    },
    computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["layout", "multiPage", "pageMinHeight", "pageWidth", "customTitles"])), {}, {
      pageTitle: function () {
        var selectedValue = this.page && this.page.title;
        return this.customTitle || selectedValue && this.$t(selectedValue) || this.title || this.routeName;
      },
      routeName: function () {
        var $routeValue = this.$route;
        return this.$t(menuStorage.loadMenuStorage($routeValue.matched[$routeValue.matched.length - 1].path));
      },
      breadcrumb: function () {
        var componentInstance2 = this,
          pageValue = this.page,
          selectedValue2 = pageValue && pageValue.breadcrumb;
        if (selectedValue2) {
          var itemList = [];
          return selectedValue2.forEach(function (item) {
            itemList.push(componentInstance2.$t(item));
          }), itemList;
        }
        return this.getRouteBreadcrumb();
      },
      marginCorrect: function () {
        return this.multiPage ? 24 : 0;
      }
    }),
    methods: extendsHelper(extendsHelper({}, vuexHelpers.mapActions("setting", ["correctPageMinHeight"])), {}, {
      getRouteBreadcrumb: function () {
        var componentInstance3 = this,
          matchedValue = this.$route.matched,
          pathValue = this.$route.path,
          itemList2 = [];
        matchedValue.filter(function (item2) {
          return pathValue.includes(item2.path);
        }).forEach(function (item3) {
          var selectedValue4 = item3.path.length === 0 ? "/home" : item3.path;
          itemList2.push(componentInstance3.$t(menuStorage.loadMenuStorage(selectedValue4)));
        });
        var selectedValue3 = this.page && this.page.title;
        return (this.customTitle || selectedValue3) && (itemList2[itemList2.length - 1] = this.customTitle || selectedValue3), itemList2;
      },
      updatePageHeight: function () {
        var selectedValue5 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.$refs.pageHeader.$el.offsetHeight + this.marginCorrect;
        this.correctPageMinHeight(this.pageHeaderHeight - selectedValue5);
        this.pageHeaderHeight = selectedValue5;
      }
    })
  },
  localValue = componentOptions3;
export default {
  name: "PageView",
  components: {
    PageToggleTransition: pageToggleTransitionModule.PageToggleTransition,
    PageLayout: componentOptions3
  },
  data: function () {
    return {
      page: {}
    };
  },
  computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["isMobile", "multiPage", "animate"])), {}, {
    desc: function () {
      return this.page.desc;
    },
    linkList: function () {
      return this.page.linkList;
    },
    extraImage: function () {
      return this.page.extraImage;
    }
  }),
  mounted: function () {
    this.page = this.$refs.page;
  },
  updated: function () {
    this.page = this.$refs.page;
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-25b22cee.css */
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
  -webkit-animation: nprogress-spinner-1f76a225 0.4s linear infinite;
  animation: nprogress-spinner-1f76a225 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-1f76a225 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-1f76a225 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.page-header {
  background: #fff;
  padding: 16px 24px;
}
.page-header.head.fixed {
  margin: auto;
  max-width: 1400px;
}
.page-header .page-header-wide .breadcrumb {
  margin-bottom: 20px;
}
.page-header .page-header-wide .detail {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
}
.page-header .page-header-wide .detail .row {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
.page-header .page-header-wide .detail .avatar {
  margin: 0 24px 0 0;
}
.page-header .page-header-wide .detail .main {
  width: 100%;
}
.page-header .page-header-wide .detail .main .title {
  font-size: 20px;
  color: rgba(0, 0, 0, 0.85);
  margin-bottom: 16px;
}
.page-header .page-header-wide .detail .main .content {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  color: rgba(0, 0, 0, 0.45);
}
.page-header .page-header-wide .detail .main .extra {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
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
}
.disabled,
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
  -webkit-animation: nprogress-spinner 0.4s linear infinite;
  animation: nprogress-spinner 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.page-header {
  margin: 0 -24px 0;
}
.link {
  line-height: 24px;
}
.link a {
  font-size: 14px;
  margin-right: 32px;
}
.link a i {
  font-size: 22px;
  margin-right: 8px;
}
.page-content {
  position: relative;
  padding: 24px 0 0;
}
.page-content.head.fixed {
  margin: 0 auto;
  max-width: 1400px;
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
  -webkit-animation: nprogress-spinner-38fc72ea 0.4s linear infinite;
  animation: nprogress-spinner-38fc72ea 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-38fc72ea {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-38fc72ea {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.extraImg {
  margin-top: -60px;
  text-align: center;
  width: 195px;
}
.extraImg img {
  width: 100%;
}
</style>
