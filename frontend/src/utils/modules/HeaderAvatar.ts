import { computed, defineComponent, h } from "vue";
import { Avatar } from "ant-design-vue";
import { UserOutlined } from "@ant-design/icons-vue";
import { useAccountStore } from "@/stores/account";
import { useUserStore } from "@/stores/user";
import type { DynamicValue } from "@/types/dynamic";

export const HeaderAvatar = defineComponent({
  name: "HeaderAvatar",
  setup() {
    const account = useAccountStore();
    const user = useUserStore();
    const userInfo = computed<DynamicValue>(() => {
      const accountUser = (account as DynamicValue).user;
      if (accountUser && (accountUser.name || accountUser.Username || accountUser.username)) return accountUser;
      return user.info || {};
    });
    const avatarUrl = computed(() => {
      const record = userInfo.value || {};
      return String(record.avatar || record.Avatar || record.headImg || "");
    });
    const displayName = computed(() => {
      const record = userInfo.value || {};
      return String(record.name || record.Username || record.username || record.UserName || "");
    });
    return () =>
      h("div", { class: "header-avatar" }, [
        h(
          Avatar,
          { class: "avatar", size: "small", src: avatarUrl.value || undefined },
          avatarUrl.value ? undefined : { icon: () => h(UserOutlined) }
        ),
        h("span", { class: "name" }, displayName.value)
      ]);
  }
});

export default HeaderAvatar;
