<template>
  <a-modal :open="open" :title="$t('editor.auto.ccd480c4e2')" width="560px" :footer="null" @cancel="emit('update:open', false)">
    <div v-if="link" class="link-dialog">
      <div class="prop-row">
        <label>{{ $t('editor.auto.c83c3deee7') }}</label>
        <a-radio-group v-model:value="link.linkType" size="small">
          <a-radio-button value="Inside">{{ $t('editor.auto.cc6bdb682a') }}</a-radio-button>
          <a-radio-button value="External">{{ $t('editor.auto.e792646e4a') }}</a-radio-button>
        </a-radio-group>
      </div>
      <template v-if="link.linkType === 'Inside'">
        <div class="prop-row">
          <label>{{ $t('editor.auto.66b732c0ef') }}</label>
          <a-select v-model:value="link.Inside.pageUUID" size="small" style="width: 100%">
            <a-select-option value="">{{ $t('editor.auto.382f4b5559') }}</a-select-option>
            <a-select-option v-for="p in pages" :key="p.id" :value="p.id">{{ p.name }}</a-select-option>
          </a-select>
        </div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.a79b46d7ef') }}</label>
          <a-input v-model:value="link.Inside.displayUUID" size="small" />
        </div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.f8ef8f9c91') }}</label>
          <a-select v-model:value="link.Inside.displayType" size="small">
            <a-select-option :value="1">{{ $t('editor.auto.febb3ed0ba') }}</a-select-option>
            <a-select-option :value="2">{{ $t('editor.auto.a18ec9b9df') }}</a-select-option>
          </a-select>
        </div>
      </template>
      <template v-else>
        <div class="prop-row">
          <label>{{ $t('editor.auto.7941ee99ca') }}</label>
          <a-input v-model:value="link.ExternalSource.Url" size="small" placeholder="https://..." />
        </div>
        <div class="prop-row">
          <label>{{ $t('editor.auto.b3c3dc49cf') }}</label>
          <a-radio-group v-model:value="link.OpenExternalType" size="small">
            <a-radio-button value="Current">{{ $t('editor.auto.6fe1e6e343') }}</a-radio-button>
            <a-radio-button value="New">{{ $t('editor.auto.ad9ce6d5b1') }}</a-radio-button>
          </a-radio-group>
        </div>
      </template>
      <div class="prop-grid-2">
        <div class="prop-row"><label>{{ $t('editor.auto.bb082cb5bb') }}</label><a-input-number v-model:value="link.width" size="small" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.1e72832676') }}</label><a-input-number v-model:value="link.height" size="small" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.748d7dc7e3') }}</label><a-input v-model:value="link.title" size="small" /></div>
        <div class="prop-row"><label>{{ $t('editor.auto.949c237d19') }}</label><a-switch v-model:checked="link.autoClose" size="small" /></div>
      </div>
      <div class="prop-row"><a-checkbox v-model:checked="link.isPopUp">{{ $t('editor.auto.5c27cba2d6') }}</a-checkbox></div>
      <div class="dialog-footer">
        <a-button @click="emit('update:open', false)">{{ $t('editor.auto.4d0b4688c7') }}</a-button>
        <a-button type="primary" @click="emit('update:open', false)">{{ $t('editor.auto.f526c89937') }}</a-button>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
defineOptions({ name: "LinkDialog" });

defineProps<{ open?: boolean; link?: any; pages?: any[] }>();
const emit = defineEmits<{ (e: "update:open", v: boolean): void }>();
</script>
