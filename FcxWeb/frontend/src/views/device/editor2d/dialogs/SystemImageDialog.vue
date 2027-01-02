<template>
  <a-modal :open="open" :title="title" width="780px" :footer="null" @cancel="close">
    <div class="system-image-dialog">
      <div class="system-image-toolbar">
        <a-tabs v-model:activeKey="activeGroup" size="small" @change="applyGroup">
          <a-tab-pane v-for="g in filteredGroups" :key="g.key" :tab="g.label" />
        </a-tabs>
        <div class="system-image-actions">
          <a-input v-model:value="keyword" size="small" allow-clear :placeholder="$t('editor.auto.7c97e4265a')" style="width: 160px" />
          <a-button size="small" @click="triggerUpload">{{ $t('editor.auto.287d6fd3a9') }}</a-button>
          <input ref="fileInput" type="file" :accept="accept" hidden @change="onUpload" />
        </div>
      </div>
      <div class="system-image-grid">
        <div
          v-for="(item, idx) in filteredItems"
          :key="idx"
          class="system-image-item"
          :class="{ active: selectedUrl === item.url }"
          @click="selectedUrl = item.url"
          @dblclick="confirm(item)"
        >
          <div class="system-image-thumb">
            <img v-if="isImage" :src="item.url" :alt="item.name" />
            <span v-else class="system-media-glyph">{{ mediaType === "video" ? "🎬" : "📦" }}</span>
          </div>
          <span class="system-image-name" :title="item.name">{{ item.name }}</span>
        </div>
        <div v-if="!filteredItems.length" class="prop-empty">{{ loading ? "加载中..." : "暂无素材" }}</div>
      </div>
      <div class="dialog-footer">
        <a-button @click="close">{{ $t('editor.auto.4d0b4688c7') }}</a-button>
        <a-button type="primary" :disabled="!selectedUrl" @click="confirmSelected">{{ $t('editor.auto.f526c89937') }}</a-button>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import * as SystemImageApi from "@/api/services/SystemImageApi";
import * as request from "@/api/client";
import * as ROUTES from "@/constants/Routes";
import { message } from "@/utils/feedback";
import { createSystemImageGroups } from "@/views/device/editor/shared/componentRegistry";

defineOptions({ name: "SystemImageDialog" });

const props = withDefaults(
  defineProps<{
    open?: boolean;
    mediaType?: "image" | "video" | "model" | "page";
    title?: string;
  }>(),
  { open: false, mediaType: "image", title: "" }
);

const emit = defineEmits<{
  (e: "update:open", v: boolean): void;
  (e: "select", payload: { url: string; item?: any }): void;
}>();

const systemGroups = createSystemImageGroups();
const libraryGroups = [
  { key: "all", label: "全部" },
  ...systemGroups.map((g: any) => ({ key: g.key, label: g.key })),
  { key: "uploaded", label: "上传" }
];

const loading = ref(false);
const keyword = ref("");
const activeGroup = ref("all");
const selectedUrl = ref("");
const rawItems = ref<any[]>([]);
const fileInput = ref<HTMLInputElement | null>(null);

const filteredGroups = computed(() => {
  if (props.mediaType === "video") return [{ key: "all", label: "系统视频" }, { key: "uploaded", label: "上传" }];
  if (props.mediaType === "model") return [{ key: "all", label: "系统模型" }, { key: "uploaded", label: "本地模型" }];
  return libraryGroups;
});

const isImage = computed(() => props.mediaType === "image" || props.mediaType === "page");
const accept = computed(() => {
  if (props.mediaType === "video") return "video/*";
  if (props.mediaType === "model") return ".glb,.gltf,.obj,.fbx,.stl,.ply";
  return "image/*";
});
const title = computed(() => {
  if (props.title) return props.title;
  const map = { image: "系统图库", page: "页面背景图库", video: "系统视频", model: "3D 模型库" };
  return map[props.mediaType] || "系统图库";
});

const filteredItems = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  return rawItems.value
    .filter((item) => activeGroup.value === "all" || activeGroup.value === "uploaded" || item.group === activeGroup.value)
    .filter((item) => !kw || `${item.name} ${item.url}`.toLowerCase().includes(kw));
});

watch(
  () => props.open,
  (v) => {
    if (v) {
      selectedUrl.value = "";
      loadList();
    }
  }
);

function normalizeList(res: any): any[] {
  const data = res?.data || {};
  const candidates = data.list || data.data || data.items || data.rows || data.images || data.records || (Array.isArray(data) ? data : []);
  const arr = Array.isArray(candidates) ? candidates : [];
  return arr.map((it: any) => {
    const url = String(it.Url || it.url || it.Path || it.path || it.ImageUrl || it.imageUrl || it.filePath || it.src || "");
    const name = String(it.Name || it.name || it.Title || it.fileName || url.split("/").pop() || "素材");
    const group = String(it.Group || it.group || it.Category || it.category || it.type || "uploaded");
    return { ...it, url, name, group };
  });
}

async function loadList() {
  loading.value = true;
  try {
    if (props.mediaType === "video") {
      const { default: videoApi } = await import("@/api/services/VideoApi");
      const res: any = await (videoApi as any).getVideoList();
      rawItems.value = normalizeList(res);
    } else {
      const res: any = await SystemImageApi.systemImageList();
      rawItems.value = normalizeList(res);
    }
  } catch {
    rawItems.value = [];
  } finally {
    loading.value = false;
  }
}

function applyGroup() {
  // computed filter handles group
}

function triggerUpload() {
  fileInput.value?.click();
}

async function onUpload(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  try {
    const form = new FormData();
    form.append("file", file, file.name);
    form.append("type", props.mediaType);
    await request.request(ROUTES.SYSTEMIMAGEUPLOAD, request.httpMethods.POST, form as any);
    message.success("上传成功");
    await loadList();
  } catch {
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => {
        const url = String(reader.result || "");
        rawItems.value.unshift({ name: file.name, url, group: "uploaded" });
        selectedUrl.value = url;
      };
      reader.readAsDataURL(file);
    } else {
      message.error("上传失败");
    }
  } finally {
    input.value = "";
  }
}

function confirm(item: any) {
  selectedUrl.value = item.url;
  emit("select", { url: item.url, item });
  close();
}

function confirmSelected() {
  const item = rawItems.value.find((i) => i.url === selectedUrl.value);
  if (item) confirm(item);
}

function close() {
  emit("update:open", false);
}
</script>
