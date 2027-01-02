<template>
  <div class="editor-page-bar">
    <div class="editor-page-select">
      <span class="editor-page-label">{{ $t('editor.auto.06dfb846bd') }}</span>
      <a-select
        :value="currentPageId || undefined"
        class="page-select"
        size="small"
        :loading="loading"
        style="width: 220px"
        :dropdown-match-select-width="false"
        @change="(v: any) => emit('select-page', String(v))"
      >
        <a-select-option v-for="page in pages" :key="page.id" :value="page.id">
          <span class="page-option">
            <span>{{ page.name }}</span>
            <span v-if="page.isHome" class="editor-page-home">{{ $t('editor.auto.ff93ad0e4e') }}</span>
            <span v-else-if="page.isLogin" class="editor-page-login">{{ $t('editor.auto.21f1e88275') }}</span>
          </span>
        </a-select-option>
      </a-select>
      <span v-if="loading" class="editor-page-loading-inline"><span class="page-spinner"></span>{{ $t('editor.auto.514c33af5c') }}</span>
    </div>

    <div class="editor-page-actions">
      <a-tooltip :title="$t('editor.auto.b899f9df2b')">
        <a-button size="small" @click="emit('add')"><template #icon><PlusOutlined /></template>{{ $t('editor.auto.94191ce210') }}</a-button>
      </a-tooltip>
      <a-tooltip :title="$t('editor.auto.dc7b95472f')">
        <a-button size="small" @click="emit('add-login')"><template #icon><LockOutlined /></template>{{ $t('editor.auto.dc7b95472f') }}</a-button>
      </a-tooltip>
      <a-tooltip :title="$t('editor.auto.bcb18b87ad')">
        <a-button size="small" :disabled="!currentPage" @click="emit('rename')"><template #icon><EditOutlined /></template>{{ $t('editor.auto.1cd80fd7a8') }}</a-button>
      </a-tooltip>
      <a-tooltip :title="$t('editor.auto.589293b996')">
        <a-button size="small" :disabled="!currentPage || loading" @click="emit('copy')"><template #icon><CopyOutlined /></template>{{ $t('editor.auto.4edd1d0087') }}</a-button>
      </a-tooltip>
      <a-tooltip :title="$t('editor.auto.d07d9fc24c')">
        <a-button size="small" :disabled="!currentPage || currentPage.isHome" @click="emit('set-home')"><template #icon><HomeOutlined /></template>{{ $t('editor.auto.d07d9fc24c') }}</a-button>
      </a-tooltip>
      <a-tooltip :title="$t('editor.auto.054157d71e')">
        <a-button size="small" danger :disabled="!currentPage || pages.length <= 1 || loading" @click="emit('delete')">
          <template #icon><DeleteOutlined /></template>{{ $t('editor.auto.3755f56f2f') }}</a-button>
      </a-tooltip>
      <a-tooltip :title="$t('editor.auto.3125b6ddf4')">
        <a-button size="small" :disabled="pageIndex <= 0" @click="emit('move', -1)">
          <template #icon><LeftOutlined /></template>
        </a-button>
      </a-tooltip>
      <a-tooltip :title="$t('editor.auto.de049e098a')">
        <a-button size="small" :disabled="pageIndex < 0 || pageIndex >= pages.length - 1" @click="emit('move', 1)">
          <template #icon><RightOutlined /></template>
        </a-button>
      </a-tooltip>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import {
  CopyOutlined,
  DeleteOutlined,
  EditOutlined,
  HomeOutlined,
  LeftOutlined,
  LockOutlined,
  PlusOutlined,
  RightOutlined
} from "@ant-design/icons-vue";

defineOptions({ name: "Editor3DPageBar" });

const props = withDefaults(
  defineProps<{
    pages: any[];
    currentPageId?: string;
    loading?: boolean;
  }>(),
  { currentPageId: "", loading: false }
);

const emit = defineEmits<{
  (e: "select-page", id: string): void;
  (e: "add"): void;
  (e: "add-login"): void;
  (e: "rename"): void;
  (e: "copy"): void;
  (e: "set-home"): void;
  (e: "delete"): void;
  (e: "move", direction: number): void;
}>();

const currentPage = computed(() => (props.pages || []).find((p) => p.id === props.currentPageId) || null);
const pageIndex = computed(() => (props.pages || []).findIndex((p) => p.id === props.currentPageId));
</script>

<style src="@/styles/views/device/editor3d/PageBar.css" scoped></style>
