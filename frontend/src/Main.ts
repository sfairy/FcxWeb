// any-boundary: restored decompiled module surface
import "./styles/vendor.css";
import "./styles/app.css";
// 应用入口：装配 Vue、ant-design-vue、路由、状态管理、权限指令与全局样式。
import Vue from "vue";
import Antd from "ant-design-vue";
import "ant-design-vue/dist/antd.css";
import App from "./App.vue";
import router from "./router/Index";
import store from "./store/Index";
import i18n from "./locales/Index";
import "./styles/index.scss";
import "./directives/Permission";
import "./directives/Fullscreen";
import ChartPanel from "./components/ChartPanel.vue";
import VideoPlayer from "./components/VideoPlayer.vue";
import LuckysheetPanel from "./components/LuckysheetPanel.vue";
import ThreeViewer from "./components/ThreeViewer.vue";
Vue.use(Antd);
Vue.component("ChartPanel", ChartPanel);
Vue.component("VideoPlayer", VideoPlayer);
Vue.component("LuckysheetPanel", LuckysheetPanel);
Vue.component("ThreeViewer", ThreeViewer);
Vue.prototype.$EventBus = new Vue();
Vue.config.productionTip = false;
new Vue({
  router,
  store,
  i18n,
  render: (createElement?: any) => createElement(App)
}).$mount("#app");
