<template>
  <a-modal :open="open" title="链接页面选择" width="560px" :footer="null" @cancel="emit('update:open', false)">
    <div v-if="link" class="link-dialog">
      <div class="prop-row">
        <label>链接类型</label>
        <a-radio-group v-model:value="link.linkType" size="small">
          <a-radio-button value="Inside">内部页面</a-radio-button>
          <a-radio-button value="External">外部链接</a-radio-button>
        </a-radio-group>
      </div>
      <template v-if="link.linkType === 'Inside'">
        <div class="prop-row">
          <label>目标页面</label>
          <a-select v-model:value="link.Inside.pageUUID" size="small" style="width: 100%">
            <a-select-option value="">请选择</a-select-option>
            <a-select-option v-for="p in pages" :key="p.id" :value="p.id">{{ p.name }}</a-select-option>
          </a-select>
        </div>
        <div class="prop-row">
          <label>应用 UUID</label>
          <a-input v-model:value="link.Inside.displayUUID" size="small" />
        </div>
        <div class="prop-row">
          <label>显示类型</label>
          <a-select v-model:value="link.Inside.displayType" size="small">
            <a-select-option :value="1">2D 组态</a-select-option>
            <a-select-option :value="2">3D 数字孪生</a-select-option>
          </a-select>
        </div>
      </template>
      <template v-else>
        <div class="prop-row">
          <label>外部地址</label>
          <a-input v-model:value="link.ExternalSource.Url" size="small" placeholder="https://..." />
        </div>
        <div class="prop-row">
          <label>打开方式</label>
          <a-radio-group v-model:value="link.OpenExternalType" size="small">
            <a-radio-button value="Current">当前窗口</a-radio-button>
            <a-radio-button value="New">新窗口</a-radio-button>
          </a-radio-group>
        </div>
      </template>
      <div class="prop-grid-2">
        <div class="prop-row"><label>弹窗宽</label><a-input-number v-model:value="link.width" size="small" /></div>
        <div class="prop-row"><label>弹窗高</label><a-input-number v-model:value="link.height" size="small" /></div>
        <div class="prop-row"><label>标题</label><a-input v-model:value="link.title" size="small" /></div>
        <div class="prop-row"><label>自动关闭</label><a-switch v-model:checked="link.autoClose" size="small" /></div>
      </div>
      <div class="prop-row"><a-checkbox v-model:checked="link.isPopUp">弹窗方式打开</a-checkbox></div>
      <div class="dialog-footer">
        <a-button @click="emit('update:open', false)">取消</a-button>
        <a-button type="primary" @click="emit('update:open', false)">确定</a-button>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
defineOptions({ name: "LinkDialog" });

defineProps<{ open?: boolean; link?: any; pages?: any[] }>();
const emit = defineEmits<{ (e: "update:open", v: boolean): void }>();
</script>
