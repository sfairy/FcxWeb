import { createApp, nextTick } from "vue";
import App from "./App.vue";
import router from "./router";
import { i18n } from "./plugins/i18n";
import { installAntd } from "./plugins/antd";
import { installPinia } from "./plugins/pinia";
import { installDirectives } from "./directives";
import { eventBus } from "./utils/event-bus";
import { createLegacyForm } from "./composables/useForm";
import { message, notification, confirm } from "./utils/feedback";
import AppIcon from "./components/base/AppIcon.vue";
import IconFont from "./components/base/IconFont.vue";
import "ant-design-vue/dist/reset.css";
import "./styles/fontawesome.css";
import "./styles/index.scss";
import "./styles/views/device/editor/runtime-chunk.css";
import "./styles/views/device/editor/runtime-chunk-legacy-port.css";
import "./styles/views/device/runtime-editor-legacy-port.css";

const app: DynamicValue = createApp(App);

installPinia(app);
app.use(i18n);
installAntd(app);
installDirectives(app);

app.component("AppIcon", AppIcon);
app.component("IconFont", IconFont);

app.config.globalProperties.$t = i18n.global.t;
(app.config.globalProperties as Record<string, unknown>).$te = (key: string) => Boolean((i18n.global.te as unknown as (k: string) => boolean)(key));
(app.config.globalProperties as Record<string, unknown>).$i18n = i18n.global;
app.config.globalProperties.$EventBus = eventBus;
app.config.globalProperties.$message = message;
app.config.globalProperties.$notification = notification;
app.config.globalProperties.$confirm = confirm;
app.config.globalProperties.$form = { createForm: () => createLegacyForm() };
app.config.globalProperties.$nextTick = nextTick;

// ant-design-vue 4.2.6 的 Tabs 溢出「更多」按钮（.ant-tabs-nav-more）带 aria-hidden="true"，
// 但鼠标点击仍会被浏览器聚焦，触发 Chrome「Blocked aria-hidden on a focused element」告警。
// 该按钮不可键盘聚焦（tabindex=-1），点击时阻止默认聚焦即可，右键/键盘行为不受影响。
document.addEventListener(
  "mousedown",
  (event: MouseEvent) => {
    const target: DynamicValue = event.target;
    if (target && typeof target.closest === "function" && target.closest(".ant-tabs-nav-more")) {
      event.preventDefault();
    }
  },
  true
);

app.use(router);

app.mount("#app");
