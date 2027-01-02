<template>
  <a-modal :open="open" :title="$t('editor.auto.b32d260645')" width="680px" :footer="null" @cancel="emit('update:open', false)">
    <div class="editor3d-help">
      <section>
        <h4>{{ $t('editor.auto.efd25dae0b') }}</h4>
        <ul>
          <li>{{ $t('editor.auto.0fc4217f7b') }}</li>
          <li>{{ $t('editor.auto.dbdee5741b') }}</li>
          <li>{{ $t('editor.auto.0bf498dbc3') }}</li>
          <li>{{ $t('editor.auto.db881a09bb') }}</li>
          <li>{{ $t('editor.auto.5f08ba5bc4') }}</li>
          <li>{{ $t('editor.auto.0a4cbd7787') }}</li>
        </ul>
      </section>
      <section>
        <h4>{{ $t('editor.auto.021cf99c0d') }}</h4>
        <div class="help-grid">
          <span>W</span><span>{{ $t('editor.auto.40ef390c65') }}</span>
          <span>E</span><span>{{ $t('editor.auto.061de39860') }}</span>
          <span>R</span><span>{{ $t('editor.auto.38ece09cbc') }}</span>
          <span>S</span><span>{{ $t('editor.auto.57d0ca48f3') }}</span>
          <span>G</span><span>{{ $t('editor.auto.fcec619c07') }}</span>
          <span>F</span><span>{{ $t('editor.auto.2a8169a990') }}</span>
          <span>Ctrl/Cmd + Z</span><span>{{ $t('editor.auto.9fcefd8dc8') }}</span>
          <span>Ctrl/Cmd + Shift + Z / Y</span><span>{{ $t('editor.auto.1238f0d363') }}</span>
          <span>Ctrl/Cmd + D</span><span>{{ $t('editor.auto.b730baaeed') }}</span>
          <span>Ctrl/Cmd + C / V</span><span>{{ $t('editor.auto.b3222c838c') }}</span>
          <span>Ctrl/Cmd + S</span><span>{{ $t('editor.auto.fadf24dbc5') }}</span>
          <span>Delete / Backspace</span><span>{{ $t('editor.auto.024140884e') }}</span>
          <span>{{ $t('editor.auto.092aaac44f') }}</span><span>{{ $t('editor.auto.9b479da2c7') }}</span>
          <span>Escape</span><span>{{ $t('editor.auto.f9c6355fa1') }}</span>
        </div>
      </section>
      <section>
        <h4>{{ $t('editor.auto.c1dc7219c3') }}</h4>
        <p>{{ $t('editor.auto.b3445b2eb1') }}</p>
      </section>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
defineOptions({ name: "Editor3DHelpDialog" });
defineProps<{ open: boolean }>();
const emit = defineEmits<{ (e: "update:open", value: boolean): void }>();
</script>

<style src="@/styles/views/device/editor3d/HelpDialog.css" scoped></style>
