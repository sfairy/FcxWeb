<template>
  <div class="editor-page-bar">
    <div class="editor-page-select">
      <span class="editor-page-label">页面</span>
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
            <span v-if="page.isHome" class="editor-page-home">首页</span>
            <span v-else-if="page.isLogin" class="editor-page-login">登录</span>
          </span>
        </a-select-option>
      </a-select>
      <span v-if="loading" class="editor-page-loading-inline"><span class="page-spinner"></span>加载中...</span>
    </div>

    <div class="editor-page-actions">
      <a-tooltip title="新增页面">
        <a-button size="small" @click="emit('add')"><template #icon><PlusOutlined /></template>添加</a-button>
      </a-tooltip>
      <a-tooltip title="新建登录页">
        <a-button size="small" @click="emit('add-login')"><template #icon><LockOutlined /></template>新建登录页</a-button>
      </a-tooltip>
      <a-tooltip title="重命名当前页">
        <a-button size="small" :disabled="!currentPage" @click="emit('rename')"><template #icon><EditOutlined /></template>重命名</a-button>
      </a-tooltip>
      <a-tooltip title="复制当前页">
        <a-button size="small" :disabled="!currentPage || loading" @click="emit('copy')"><template #icon><CopyOutlined /></template>复制</a-button>
      </a-tooltip>
      <a-tooltip title="设为首页">
        <a-button size="small" :disabled="!currentPage || currentPage.isHome" @click="emit('set-home')"><template #icon><HomeOutlined /></template>设为首页</a-button>
      </a-tooltip>
      <a-tooltip title="删除当前页">
        <a-button size="small" danger :disabled="!currentPage || pages.length <= 1 || loading" @click="emit('delete')">
          <template #icon><DeleteOutlined /></template>删除
        </a-button>
      </a-tooltip>
      <a-tooltip title="左移页面顺序">
        <a-button size="small" :disabled="pageIndex <= 0" @click="emit('move', -1)">
          <template #icon><LeftOutlined /></template>
        </a-button>
      </a-tooltip>
      <a-tooltip title="右移页面顺序">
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
