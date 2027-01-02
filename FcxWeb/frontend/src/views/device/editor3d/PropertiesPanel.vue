<template>
  <div class="editor3d-properties-panel">
    <template v-if="item">
      <div class="prop-tabs ant-tabs ant-tabs-top ant-tabs-small ant-tabs-line">
        <div role="tablist" tabindex="0" class="ant-tabs-bar ant-tabs-top-bar ant-tabs-small-bar">
          <div class="ant-tabs-nav-container ant-tabs-nav-container-scrolling">
            <span
              unselectable="on"
              class="ant-tabs-tab-prev ant-tabs-tab-arrow-show"
              :class="{ 'ant-tabs-tab-btn-disabled': activeIndex === 0 }"
              @click="selectPrevTab"
            >
              <span class="ant-tabs-tab-prev-icon">
                <LeftOutlined class="ant-tabs-tab-prev-icon-target" />
              </span>
            </span>
            <span
              unselectable="on"
              class="ant-tabs-tab-next ant-tabs-tab-arrow-show"
              :class="{ 'ant-tabs-tab-btn-disabled': activeIndex === tabs.length - 1 }"
              @click="selectNextTab"
            >
              <span class="ant-tabs-tab-next-icon">
                <RightOutlined class="ant-tabs-tab-next-icon-target" />
              </span>
            </span>
            <div class="ant-tabs-nav-wrap">
              <div class="ant-tabs-nav-scroll">
                <div class="ant-tabs-nav ant-tabs-nav-animated" :style="{ transform: `translate3d(${navOffset}px, 0px, 0px)` }">
                  <div>
                    <div
                      v-for="tab in visibleTabs"
                      :key="tab.key"
                      role="tab"
                      aria-disabled="false"
                      :aria-selected="activeTab === tab.key"
                      class="ant-tabs-tab"
                      :class="{ 'ant-tabs-tab-active': activeTab === tab.key }"
                      @click="activeTab = tab.key"
                    >
                      {{ tab.label }}
                    </div>
                  </div>
                  <div
                    class="ant-tabs-ink-bar ant-tabs-ink-bar-animated"
                    :style="{ display: 'block', transform: `translate3d(${activeIndex * 92}px, 0px, 0px)`, width: '60px' }"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          class="ant-tabs-content ant-tabs-content-animated ant-tabs-top-content"
          :style="{ marginLeft: `-${activeIndex * 100}%` }"
        >
          <div
            v-for="tab in visibleTabs"
            :key="tab.key"
            role="tabpanel"
            :aria-hidden="activeTab !== tab.key"
            class="ant-tabs-tabpane"
            :class="activeTab === tab.key ? 'ant-tabs-tabpane-active' : 'ant-tabs-tabpane-inactive'"
          >
            <template v-if="activeTab === tab.key">
              <template v-if="is2D">
                <ISM2DPropertiesBridge
                  :object="item"
                  :pages="pages"
                  :cells="cells"
                  :scripts="scripts"
                  @change="emit('update', {})"
                  @update-object="(patch: any) => emit('update', patch)"
                  @open-device-data="(payload: any) => emit('open-device-data', payload)"
                  @open-link-dialog="(act: any) => emit('open-link-dialog', act)"
                />
              </template>
              <template v-else>
                <StylePropertiesTab
                  v-if="tab.key === 'style'"
                  :item="item"
                  @update="(patch: any) => emit('update', patch)"
                  @focus="emit('focus')"
                  @redraw-pipe="emit('redraw-pipe')"
                />
                <MaterialPropertiesTab
                  v-else-if="tab.key === 'material'"
                  :item="item"
                  @update="(patch: any) => emit('update', patch)"
                />
                <template v-else-if="tab.key === 'animate'">
                  <AnimatePropertiesTab :item="item" @update="(patch: any) => emit('update', patch)" />
                  <div v-if="item.isExternalModel || item.type === 'gltf'" class="tab-section">
                    <div class="tab-section-title">{{ $t('editor.auto.modelAnimation') }}</div>
                    <ModelAnimationPropertiesTab :item="item" @update="(patch: any) => emit('update', patch)" />
                  </div>
                </template>
                <BehaviorPropertiesTab
                  v-else-if="tab.key === 'behavior'"
                  :item="item"
                  :objects="objects"
                  :pages="pages"
                  :scripts="scripts"
                  @update="(patch: any) => emit('update', patch)"
                />
                <DataPropertiesTab
                  v-else-if="tab.key === 'data'"
                  :item="item"
                  @update="(patch: any) => emit('update', patch)"
                  @open-device-data="(payload: any) => emit('open-device-data', payload)"
                />
              </template>
            </template>
          </div>
        </div>
      </div>
    </template>

    <template v-else>
      <div class="no-select-tip">
        <i class="fas fa-mouse-pointer"></i>
        <div>{{ $t('editor.auto.selectObjectToEditHint') }}</div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { LeftOutlined, RightOutlined } from "@ant-design/icons-vue";
import StylePropertiesTab from "./tabs/StylePropertiesTab.vue";
import BehaviorPropertiesTab from "./tabs/BehaviorPropertiesTab.vue";
import MaterialPropertiesTab from "./tabs/MaterialPropertiesTab.vue";
import DataPropertiesTab from "./tabs/DataPropertiesTab.vue";
import AnimatePropertiesTab from "./tabs/AnimatePropertiesTab.vue";
import ModelAnimationPropertiesTab from "./tabs/ModelAnimationPropertiesTab.vue";
import ISM2DPropertiesBridge from "./ISM2DPropertiesBridge.vue";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "Editor3DPropertiesPanel" });

const props = withDefaults(
  defineProps<{
    item?: any | null;
    objects?: any[];
    pages?: any[];
    scripts?: any[];
    cells?: any[];
  }>(),
  { item: null, objects: () => [], pages: () => [], scripts: () => [], cells: () => [] }
);

const emit = defineEmits<{
  (e: "update", patch: Record<string, any>): void;
  (e: "focus"): void;
  (e: "redraw-pipe"): void;
  (e: "action", action: string): void;
  (e: "open-device-data", payload: any): void;
  (e: "open-link-dialog", act: any): void;
}>();

const activeTab = ref("style");
const tabs = [
  { key: "style", get label() { return t('editor.auto.style'); } },
  { key: "behavior", get label() { return t('editor.auto.events'); } },
  { key: "material", get label() { return t('editor.auto.material'); } },
  { key: "data", get label() { return t('editor.auto.data'); } },
  { key: "animate", get label() { return t('editor.auto.animation'); } },
  { key: "modelAnimation", get label() { return t('editor.auto.modelAnimation'); }, hidden: true }
];

const visibleTabs = computed(() => tabs.filter((tab: any) => !tab.hidden || tab.key === "modelAnimation"));
const activeIndex = computed(() => Math.max(0, visibleTabs.value.findIndex((tab: any) => tab.key === activeTab.value)));
// 与演示站 AntD Tabs 一致：最后一个页签激活时导航向左滚动 74px
const navOffset = computed(() => (activeIndex.value === visibleTabs.value.length - 1 ? -74 : 0));

function selectPrevTab() {
  if (activeIndex.value > 0) activeTab.value = visibleTabs.value[activeIndex.value - 1].key;
}

function selectNextTab() {
  if (activeIndex.value < visibleTabs.value.length - 1) activeTab.value = visibleTabs.value[activeIndex.value + 1].key;
}

const is2D = computed(() => Boolean(props.item?.is2DComponent || props.item?.type === "2dComponent"));

watch(
  () => props.item?.id,
  () => {
    activeTab.value = "style";
  }
);
</script>

<style src="@/styles/views/device/editor3d/PropertiesPanel.css" scoped></style>
