<template>
  <a-modal :open="open" :title="$t('editor.auto.selectLinkPage')" width="560px" :footer="null" @cancel="emit('update:open', false)">
    <div v-if="link" class="link-dialog">
      <div class="prop-row">
        <label>{{ $t('editor.auto.linkType') }}</label>
        <a-radio-group v-model:value="link.linkType" size="small">
          <a-radio-button value="Inside">{{ $t('editor.auto.internalPage') }}</a-radio-button>
          <a-radio-button value="External">{{ $t('editor.auto.externalLink') }}</a-radio-button>
        </a-radio-group>
      </div>
      <template v-if="link.linkType === 'Inside'">
        <div class="prop-row">
          <label>{{ $t('editor.auto.targetPage') }}</label>
          <a-select v-model:value="link.Inside.pageUUID" size="small" style="width: 100%">
            <a-select-option value="">{{ $t('editor.auto.pleaseSelect') }}</a-select-option>
            <a-select-option v-for="p in pages" :key="p.id" :value="p.id">{{ p.name }}</a-select-option>
          </a-select>
        </div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.applyUuid') }}</label>
          <a-input v-model:value="link.Inside.displayUUID" size="small" />
        </div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.displayType') }}</label>
          <a-select v-model:value="link.Inside.displayType" size="small">
            <a-select-option :value="1">{{ $t('editor.auto.configuration2d') }}</a-select-option>
            <a-select-option :value="2">{{ $t('editor.auto.digitalTwin3d') }}</a-select-option>
          </a-select>
        </div>
      </template>
      <template v-else>
        <div class="prop-row">
          <label>{{ $t('editor.auto.externalAddress') }}</label>
          <a-input v-model:value="link.ExternalSource.Url" size="small" placeholder="https://..." />
        </div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.openMode') }}</label>
          <a-radio-group v-model:value="link.OpenExternalType" size="small">
            <a-radio-button value="Current">{{ $t('editor.auto.currentWindow') }}</a-radio-button>
            <a-radio-button value="New">{{ $t('editor.auto.newWindow') }}</a-radio-button>
          </a-radio-group>
        </div>
      </template>
      <div class="prop-grid-2">
        <div class="prop-row"><label>{{ $t('editor.auto.dialogWidth') }}</label><a-input-number v-model:value="link.width" size="small" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.dialogHeight') }}</label><a-input-number v-model:value="link.height" size="small" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.title') }}</label><a-input v-model:value="link.title" size="small" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.autoClose') }}</label><a-switch v-model:checked="link.autoClose" size="small" /></div>
      </div>
      <div class="prop-row"><a-checkbox v-model:checked="link.isPopUp">{{ $t('editor.auto.openInDialogOption') }}</a-checkbox></div>
      <div class="dialog-footer">
        <a-button @click="emit('update:open', false)">{{ $t('editor.auto.cancel') }}</a-button>
        <a-button type="primary" @click="emit('update:open', false)">{{ $t('editor.auto.confirm') }}</a-button>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
defineOptions({ name: "LinkDialog" });

defineProps<{ open?: boolean; link?: any; pages?: any[] }>();
const emit = defineEmits<{ (e: "update:open", v: boolean): void }>();
</script>
