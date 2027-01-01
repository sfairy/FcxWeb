import { computed, defineComponent, h } from "vue";
import { Avatar } from "ant-design-vue";
import { UserOutlined } from "@ant-design/icons-vue";
import { useAccountStore } from "@/stores/account";
import { useUserStore } from "@/stores/user";
import type { DynamicValue } from "@/types/dynamic";

export const HeaderAvatar: DynamicValue = defineComponent({
  name: "HeaderAvatar",
  setup() {
    const account: DynamicValue = useAccountStore();
    const user: DynamicValue = useUserStore();
    const userInfo: DynamicValue = computed<DynamicValue>(() => {
      const accountUser: DynamicValue = (account as DynamicValue).user;
      if (accountUser && (accountUser.name || accountUser.Username || accountUser.username)) return accountUser;
      return user.info || {};
    });
    const avatarUrl: DynamicValue = computed(() => {
      const record: DynamicValue = userInfo.value || {};
      return String(record.avatar || record.Avatar || record.headImg || "");
    });
    const displayName: DynamicValue = computed(() => {
      const record: DynamicValue = userInfo.value || {};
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
