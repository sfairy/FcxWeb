import { defineStore } from "pinia";
import request from "@/api/client";
import type { DynamicValue } from "@/types/dynamic";

export const useProjectStore: DynamicValue = defineStore("project", {
  state: () => ({
    list: JSON.parse(localStorage.getItem("fcxweb-projects") || "[]") as DynamicValue[],
    uuid: localStorage.getItem("fcxweb-project") || ""
  }),
  actions: {
    setList(list: DynamicValue[]) {
      this.list = list || [];
      localStorage.setItem("fcxweb-projects", JSON.stringify(this.list));
    },
    setUuid(uuid: string) {
      this.uuid = uuid || "";
      if (uuid) localStorage.setItem("fcxweb-project", uuid);
      else localStorage.removeItem("fcxweb-project");
    },
    async loadProjects() {
      try {
        const response: DynamicValue = await request({ url: "/ProjectList", method: "get", params: { page: 1, size: 500 } });
        const list: DynamicValue = (response && response.data) || [];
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
    },
    clear() {
      this.list = [];
      this.uuid = "";
      try {
        localStorage.removeItem("fcxweb-projects");
        localStorage.removeItem("fcxweb-project");
      } catch {
        // ignore storage errors
      }
    }
  }
});

export type ProjectStore = ReturnType<typeof useProjectStore>;
