<template>
  <div class="polyhaven-browser">
    <div class="phb-toolbar">
      <span class="phb-search ant-input-affix-wrapper ant-input-affix-wrapper-sm">
        <span class="ant-input-prefix">
          <i :aria-label="$t('editor.auto.searchIconLabel')" class="anticon anticon-search" style="color: rgb(85, 85, 136)">
            <SearchOutlined />
          </i>
        </span>
        <input
          v-model="keyword"
          :placeholder="$t('editor.auto.searchFreeModels')"
          type="text"
          class="ant-input ant-input-sm"
          @keyup.enter="doSearch"
        />
        <span class="ant-input-suffix"></span>
      </span>
      <a-button type="primary" size="small" :loading="loading" @click="doSearch">{{ $t('editor.auto.search') }}</a-button>
    </div>

    <div v-if="!filtered.length" class="phb-empty">
      {{ loading ? $t('editor.auto.loadingPolyHavenModelLibrary') : $t('editor.auto.noMatchingModels') }}
    </div>
    <div v-else class="phb-grid scrollbar">
      <div
        v-for="item in filtered"
        :key="item.id"
        :title="item.title || item.name"
        class="phb-card"
        @click="download(item)"
      >
        <div class="phb-card-thumb">
          <img :src="item.thumbnail" alt="thumb" loading="lazy" />
          <div v-if="item.poly !== undefined" class="phb-card-poly">{{ item.poly }}</div>
        </div>
        <div class="phb-card-label">{{ item.name || item.id }}</div>
        <div class="phb-card-meta">
          <span>{{ item.meta || (item.categories || []).slice(0, 2).join(" / ") }}</span>
          <a
            v-if="item.link"
            :href="item.link"
            target="_blank"
            rel="noreferrer"
            class="phb-card-link"
            @click.stop
          >
            <i class="fas fa-external-link-alt"></i>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { SearchOutlined } from "@ant-design/icons-vue";
import {
  downloadPolyHavenModel,
  fetchPolyHavenModels,
  type PolyHavenAsset
} from "./scene/loaders";
import { DEFAULT_POLYHAVEN_MODELS } from "./polyhavenDefaults";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "Editor3DPolyHavenPanel" });

const emit = defineEmits<{
  (e: "model-ready", payload: { url: string; dataUrl: string; name: string; source: string }): void;
  (e: "notify", message: string, type?: "success" | "error" | "warning" | "info"): void;
}>();

const keyword = ref("");
const loading = ref(false);
const downloadingId = ref<string | null>(null);
const items = ref<PolyHavenAsset[]>(DEFAULT_POLYHAVEN_MODELS.map((item) => ({ ...item })));

const filtered = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  if (!kw) return items.value;
  return items.value.filter((it) =>
    `${it.name} ${it.id} ${it.meta || ""} ${it.categories?.join(" ") || ""}`.toLowerCase().includes(kw)
  );
});

async function doSearch() {
  if (loading.value) return;
  loading.value = true;
  try {
    const list = await fetchPolyHavenModels(true);
    if (list.length) {
      items.value = list.map((it) => ({
        ...it,
        title: it.title || it.name,
        meta: it.meta || (it.categories || []).slice(0, 2).join(" / "),
        poly: it.poly ?? "",
        link: it.link || `https://polyhaven.com/a/${it.id}`
      }));
    }
  } catch {
    // 保留内置演示模型列表
  } finally {
    loading.value = false;
  }
}

async function download(item: PolyHavenAsset) {
  if (downloadingId.value) return;
  downloadingId.value = item.id;
  try {
    const result = await downloadPolyHavenModel(item.id, (text) => {
      void text;
    });
    emit("model-ready", {
      url: result.url,
      dataUrl: result.dataUrl,
      name: result.name || item.name || item.id,
      source: "polyhaven"
    });
    emit("notify", t('editor.auto.modelDownloadedMessage', { p0: result.name || item.name }), "success");
  } catch (e: any) {
    emit("notify", e?.message || t('editor.auto.polyHavenDownloadFailed'), "error");
  } finally {
    downloadingId.value = null;
  }
}
</script>

<style src="@/styles/views/device/editor3d/PolyHavenPanel.css" scoped></style>
