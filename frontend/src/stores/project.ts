import { defineStore } from "pinia";
import request from "@/api/client";
import type { DynamicValue } from "@/types/dynamic";

export const useProjectStore = defineStore("project", {
  state: () => ({
    list: JSON.parse(localStorage.getItem("ism-projects") || "[]") as DynamicValue[],
    uuid: localStorage.getItem("ism-project") || ""
  }),
  actions: {
    setList(list: DynamicValue[]) {
      this.list = list || [];
      localStorage.setItem("ism-projects", JSON.stringify(this.list));
    },
    setUuid(uuid: string) {
      this.uuid = uuid || "";
      if (uuid) localStorage.setItem("ism-project", uuid);
      else localStorage.removeItem("ism-project");
    },
    async loadProjects() {
      try {
        const response = await request({ url: "/ProjectList", method: "get", params: { page: 1, size: 500 } });
        const list = (response && response.data) || [];
        this.setList(list);
        if (!this.uuid && list.length) {
          this.setUuid(list[0].uuid || list[0].UUID || "");
        }
        return list;
      } catch {
        return [];
      }
    },
    switchProject(uuid: string) {
      this.setUuid(uuid);
    }
  }
});

export type ProjectStore = ReturnType<typeof useProjectStore>;
