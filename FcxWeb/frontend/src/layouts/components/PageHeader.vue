<template>
  <div class="page-header">
    <div class="page-header-wide">
      <div class="breadcrumb">
        <div class="ant-breadcrumb">
          <span v-for="(item, index) in breadcrumbItems" :key="item.path" class="ant-breadcrumb-item">
            <span class="ant-breadcrumb-link"><span>{{ item.title }}</span></span>
            <span v-if="index < breadcrumbItems.length - 1" class="ant-breadcrumb-separator">/</span>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import uiRoutesJson from "@/config/UiRoutes.json";
import menuTitlesJson from "@/config/MenuTitles.json";
import type { DynamicRecord } from "@/types/dynamic";

defineOptions({ name: "LayoutPageHeader" });

const route = useRoute();
const uiRoutes = uiRoutesJson as DynamicRecord[];
const menuTitles = menuTitlesJson as Record<string, string>;

interface Crumb {
  title: string;
  path: string;
}

function normalizePath(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

function findByRouter(router: string): DynamicRecord | undefined {
  return uiRoutes.find((entry) => entry.router === router);
}

function findEntry(): DynamicRecord | undefined {
  const meta = route.meta || {};
  const name = String((meta.name as string) || "");
  if (name) {
    const byRouter = findByRouter(name);
    if (byRouter) return byRouter;
  }
  const currentPath = normalizePath(route.path);
  const exact = uiRoutes.find((entry) => normalizePath(String(entry.path || "")) === currentPath);
  if (exact) return exact;
  const pattern = uiRoutes.find((entry) => {
    const candidate = String(entry.path || "");
    if (!candidate.includes(":")) return false;
    const parts = candidate.split("/").filter(Boolean);
    const segs = route.path.split("/").filter(Boolean);
    if (parts.length !== segs.length) return false;
    return parts.every((part, index) => part.startsWith(":") || part === segs[index]);
  });
  return pattern;
}

const crumbs = computed<Crumb[]>(() => {
  const list: Crumb[] = [];
  const seen = new Set<string>();
  let entry = findEntry();
  while (entry) {
    const routerKey = String(entry.router || "");
    if (seen.has(routerKey)) break;
    seen.add(routerKey);
    if (routerKey && routerKey !== "root") {
      const title = menuTitles[routerKey] || String(entry.title || routerKey);
      list.unshift({ title, path: String(entry.path || "") });
    }
    const parent = String(entry.parent || "");
    if (!parent || parent === "root") break;
    entry = findByRouter(parent);
  }
  if (!list.length) {
    const meta = route.meta || {};
    const title = String((meta.title as string) || (meta.name as string) || "");
    if (title && title !== "root") list.push({ title, path: route.path });
  }
  return list;
});

const breadcrumbItems = computed<Crumb[]>(() => [
  { title: "首页", path: "__home__" },
  ...crumbs.value
]);
</script>

<style lang="scss">
.admin-layout {
  .page-header {
    background: #ffffff;
    padding: 12px 24px;
    width: 100%;
    margin: 0 0 12px !important;
    z-index: 1;
    border: 1px solid #e5eaf0 !important;
    border-radius: 6px !important;
    box-shadow: 0 2px 10px rgba(20, 35, 50, 0.035);

    .page-header-wide .breadcrumb {
      font-weight: 400;
      color: #606266;
      cursor: text;
      margin-bottom: 0;

      .ant-breadcrumb {
        font-size: 14px;
        line-height: 21px;

        .ant-breadcrumb-separator {
          margin: 0 8px;
        }

        .ant-breadcrumb-item:last-child .ant-breadcrumb-separator {
          display: none;
        }
      }
    }
  }
}
</style>
