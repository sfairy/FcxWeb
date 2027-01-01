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
import "ant-design-vue/dist/reset.css";
import "./styles/index.scss";

const app: DynamicValue = createApp(App);

installPinia(app);
app.use(i18n);
installAntd(app);
installDirectives(app);

app.component("AppIcon", AppIcon);

app.config.globalProperties.$t = i18n.global.t;
(app.config.globalProperties as Record<string, unknown>).$te = (key: string) => Boolean((i18n.global.te as unknown as (k: string) => boolean)(key));
(app.config.globalProperties as Record<string, unknown>).$i18n = i18n.global;
app.config.globalProperties.$EventBus = eventBus;
app.config.globalProperties.$message = message;
app.config.globalProperties.$notification = notification;
app.config.globalProperties.$confirm = confirm;
app.config.globalProperties.$form = { createForm: () => createLegacyForm() };
app.config.globalProperties.$nextTick = nextTick;

app.use(router);

app.mount("#app");
