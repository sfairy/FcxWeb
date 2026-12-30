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
import * as vuexHelpers from "@/constants/modules/vuexHelpers.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
import * as menuStorage from "@/utils/modules/menuStorage.js";
import * as pageToggleTransitionModule from "@/constants/modules/pageToggleTransition.js";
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
<style src="@/styles/chunks/chunk-25b22cee.css"></style>
