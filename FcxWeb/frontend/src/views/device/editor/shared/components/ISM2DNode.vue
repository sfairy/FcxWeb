<template>
  <div
    v-show="!isHidden"
    class="ism-2d-node"
    :class="[`ism-2d-node--${renderMode}`, animationClass, { 'is-edit': editMode, 'is-selected': selected, 'is-bound': !!firstPoint, 'is-alarm': isAlarm }]"
    :data-identifier="identifier"
    :data-cell-id="cellId"
    :data-shape="shape"
    :style="rootStyle"
    @click="onEvent('click', $event)"
    @dblclick="onEvent('dblclick', $event)"
    @mousedown="onEvent('mousedown', $event)"
    @mouseup="onEvent('mouseup', $event)"
    @mouseenter="onEvent('mouseenter', $event)"
    @mouseleave="onEvent('mouseleave', $event)"
  >
    <!-- WebComponent 远程组件 -->
    <RemoteComponentFrame
      v-if="renderMode === 'remote'"
      :detail="detail"
      :edit-mode="editMode"
      :is-tool-box="isToolBox"
      :runtime="store"
      :src="remoteSrc"
      @component-event="onRemoteComponentEvent"
    />

    <!-- 数据历史报表（设备历史查询卡片） -->
    <ISMDataHistoryReport
      v-else-if="renderMode === 'historyReport'"
      :shape="shape"
      :detail="detail"
      :data-value="firstRawValue"
      :edit-mode="editMode"
    />

    <!-- 图表 -->
    <ISMChartRenderer
      v-else-if="renderMode === 'chart'"
      :shape="shape"
      :detail="detail"
      :width="nodeWidth"
      :height="nodeHeight"
      :data-value="chartDataValue"
      :edit-mode="editMode"
    />

    <!-- 数据表格 -->
    <ISM2DTable
      v-else-if="renderMode === 'table'"
      :shape="shape"
      :detail="detail"
      :data-value="firstRawValue"
    />

    <!-- 地图 GIS / 室内 -->
    <ISM2DMap
      v-else-if="renderMode === 'map'"
      :shape="shape"
      :detail="detail"
      :data-value="firstRawValue"
    />

    <!-- 视频播放 -->
    <template v-else-if="renderMode === 'video'">
      <LivePlayer
        :src="videoSrc"
        :poster="videoPoster"
        :autoplay="videoAutoplay"
        :loop="videoLoop"
        :muted="videoMuted"
        :controls="videoControls"
        :placeholder-text="detail?.name || $t('editor.auto.videoSource')"
        :reload-token="videoReloadToken"
      />
      <VideoDetectionOverlay
        v-if="videoAiEnabled"
        :boxes="detectionBoxes"
        :visible="true"
        :show-labels="true"
      />
    </template>

    <!-- AI 识别/检测叠层 -->
    <template v-else-if="renderMode === 'detection'">
      <LivePlayer :src="videoSrc" :poster="videoPoster" muted autoplay loop :placeholder-text="detail?.name || $t('editor.auto.detectionScreen')" />
      <VideoDetectionOverlay :boxes="detectionBoxes" :visible="true" :show-labels="true" />
    </template>

    <!-- SVG / 图形 / 流程图 / 箭头 / 电气 / 边框装饰 -->
    <ISMSvgGraphic
      v-else-if="renderMode === 'svg'"
      :shape="shape"
      :detail="detail"
    />

    <!-- 图片 -->
    <template v-else-if="renderMode === 'image'">
      <img v-if="imageSrc" class="ism-2d-node__img" :src="imageSrc" :alt="detail?.name || shape" draggable="false" />
      <div v-else class="ism-2d-node__image-placeholder">
        <span class="ism-2d-node__placeholder-icon">🖼</span>
        <span class="ism-2d-node__placeholder-label">{{ detail?.name || shape }}</span>
      </div>
    </template>

    <!-- 按钮 -->
    <button
      v-else-if="renderMode === 'button'"
      type="button"
      class="ism-2d-node__button"
      :style="buttonStyle"
    >
      {{ displayText || detail?.name || $t('editor.auto.button') }}
    </button>

    <!-- 输入框 -->
    <input
      v-else-if="renderMode === 'input'"
      class="ism-2d-node__input"
      :style="inputStyle"
      :value="keyboardVisible ? keyboardValue : displayText"
      :placeholder="placeholderText"
      :readonly="editMode || (!hasRuntimeBinding && !keyboardEnabled)"
      @click.stop="onEvent('click', $event)"
      @dblclick.stop="onEvent('dblclick', $event)"
      @focus="onInputFocus"
      @blur="onInputBlur"
      @change="onInputChange"
    />

    <!-- 开关 -->
    <div
      v-else-if="renderMode === 'switch'"
      class="ism-2d-node__switch"
      :class="{ 'is-checked': switchChecked }"
      :style="switchStyle"
      role="switch"
      :aria-checked="switchChecked"
      @click.stop="onSwitchClick"
    >
      <span class="ism-2d-node__switch-thumb"></span>
      <span class="ism-2d-node__switch-label">{{ switchChecked ? switchOnText : switchOffText }}</span>
    </div>

    <!-- 进度条 -->
    <div v-else-if="renderMode === 'progress'" class="ism-2d-node__progress" :style="progressWrapStyle">
      <div class="ism-2d-node__progress-track" :style="{ background: style.backColor && style.backColor !== 'transparent' ? style.backColor : 'rgba(105,192,255,0.18)' }">
        <div class="ism-2d-node__progress-fill" :style="{ width: `${progressPercent}%`, background: progressColor }"></div>
      </div>
      <span v-if="progressShowText" class="ism-2d-node__progress-text">{{ progressPercent }}%</span>
    </div>

    <!-- 实时时间 -->
    <div v-else-if="renderMode === 'time'" class="ism-2d-node__text" :style="textStyle">{{ timeText }}</div>

    <!-- 变量 -->
    <div v-else-if="renderMode === 'variable'" class="ism-2d-node__text" :style="textStyle" :title="variableTitle">
      {{ displayText }}
    </div>

    <!-- 用户 / 登录状态 -->
    <div v-else-if="renderMode === 'user'" class="ism-2d-node__login" :style="loginStyle">
      <span class="ism-2d-node__login-icon">{{ detail?.name?.includes("密码") ? "🔒" : detail?.name?.includes("退出") ? "⎋" : "👤" }}</span>
      <span class="ism-2d-node__text" :style="textStyle">{{ loginDisplay }}</span>
    </div>

    <!-- 语音状态 -->
    <div v-else-if="renderMode === 'voice'" class="ism-2d-node__voice" :style="{ color: textColor }">
      <span class="ism-2d-node__voice-icon">🔊</span>
      <span class="ism-2d-node__text" :style="textStyle">{{ displayText }}</span>
    </div>

    <!-- 下拉框 -->
    <div v-else-if="renderMode === 'select'" class="ism-2d-node__select-wrap" :style="inputStyle">
      <select class="ism-2d-node__select" :value="displayText" :disabled="editMode" @click.stop @change="onSelectChange">
        <option v-for="opt in selectOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
      </select>
    </div>

    <!-- 菜单导航 -->
    <div v-else-if="renderMode === 'menu'" class="ism-2d-node__menu view-menu-panel mymenu" :style="menuStyle">
      <div class="view-menu-scroll" :class="menuScrollClass">
        <ul class="ism-2d-node__menu-list">
          <li v-for="(item, index) in menuItems" :key="index" class="ism-2d-node__menu-li">
            <a
              class="ism-2d-node__menu-item submenu-title-wrapper"
              :class="{ active: index === activeMenuIndex, 'menu-active': index === activeMenuIndex }"
              @click.stop="onMenuClick(item, index)"
            >
              <span>{{ menuItemLabel(item, index) }}</span>
              <span
                v-if="menuHasChildren(item)"
                class="ism-2d-node__menu-arrow"
                @click.stop="toggleSubmenu(index)"
              >{{ openSubmenus[index] ? "▾" : "▸" }}</span>
            </a>
            <ul v-if="menuHasChildren(item) && openSubmenus[index]" class="ism-2d-node__submenu">
              <li v-for="(child, childIndex) in menuChildren(item)" :key="childIndex">
                <a
                  class="ism-2d-node__submenu-item submenu-title-wrapper"
                  @click.stop="onMenuClick(child, index, childIndex)"
                >
                  {{ menuItemLabel(child, childIndex) }}
                </a>
              </li>
            </ul>
          </li>
        </ul>
        <span v-if="!menuItems.length" class="ism-2d-node__placeholder-label">{{ displayText || detail?.name || $t('editor.auto.navigationMenu') }}</span>
      </div>
      <span class="view-line-arrow" aria-hidden="true"><span class="passby"></span><span class="passbx"></span></span>
    </div>

    <!-- 轮播图 -->
    <div v-else-if="renderMode === 'slide'" class="ism-2d-node__slide">
      <img v-if="slideImages.length" class="ism-2d-node__img" :src="slideImages[activeSlide % slideImages.length]" alt="slide" draggable="false" />
      <div v-else class="ism-2d-node__image-placeholder">
        <span class="ism-2d-node__placeholder-icon">▣</span>
        <span class="ism-2d-node__placeholder-label">{{ detail?.name || $t('editor.auto.carousel') }}</span>
      </div>
      <div v-if="slideImages.length > 1" class="ism-2d-node__slide-dots">
        <span
          v-for="(_, index) in slideImages"
          :key="index"
          class="ism-2d-node__slide-dot"
          :class="{ active: index === activeSlide % slideImages.length }"
        ></span>
      </div>
    </div>

    <!-- 滑块 -->
    <div v-else-if="renderMode === 'slider'" class="ism-2d-node__slider-wrap">
      <input
        type="range"
        class="ism-2d-node__slider"
        :min="sliderMin"
        :max="sliderMax"
        :step="sliderStep"
        :value="sliderValue"
        :disabled="editMode"
        @input="onSliderInput"
        @click.stop
      />
      <span class="ism-2d-node__slider-value" :style="{ color: textColor }">{{ sliderValue }}</span>
    </div>

    <!-- 滚动字幕 / 弹幕 -->
    <div v-else-if="renderMode === 'barrage'" class="ism-2d-node__barrage marquee-container">
      <div
        class="ism-2d-node__barrage-marquee barrage-marquee"
        :class="`barrage-${barrageDirection}`"
        @mouseenter="barragePaused = true"
        @mouseleave="barragePaused = false"
      >
        <div
          class="ism-2d-node__barrage-track barrage-track"
          :class="[`barrage-${barrageDirection}`, { 'barrage-paused': barragePaused }]"
          :style="barrageTrackStyle"
        >
          <span
            v-for="(item, index) in barrageItems"
            :key="index"
            class="barrage-item"
            :style="barrageItemStyle"
          >{{ item }}</span>
        </div>
      </div>
    </div>

    <!-- HTML 片段 -->
    <div v-else-if="renderMode === 'html'" class="ism-2d-node__html" v-html="htmlContent"></div>

    <!-- 页面容器 -->
    <div v-else-if="renderMode === 'container'" class="ism-2d-node__container pager-graph-container">
      <template v-if="containerCells.length">
        <div class="ism-2d-node__container-page">
          <div
            v-for="child in pagedContainerCells"
            :key="child.id || child?.data?.detail?.identifier"
            class="ism-2d-node__container-child"
            :style="childWrapStyle(child)"
          >
            <ISM2DNode
              :shape="child.shape || child?.data?.detail?.type"
              :detail="child?.data?.detail || child.detail || child"
              :cell="child"
              :edit-mode="editMode"
              :runtime="store"
            />
          </div>
        </div>
        <div v-if="containerTotalPages > 1" class="ism-2d-node__pager-bar">
          <button type="button" class="btn-query" :disabled="containerPage <= 1" @click.stop="goContainerPage(containerPage - 1)">‹</button>
          <span>{{ containerPage }} / {{ containerTotalPages }}</span>
          <button type="button" class="btn-query" :disabled="containerPage >= containerTotalPages" @click.stop="goContainerPage(containerPage + 1)">›</button>
        </div>
      </template>
      <div v-else class="ism-2d-node__image-placeholder">
        <span class="ism-2d-node__placeholder-icon">▤</span>
        <span class="ism-2d-node__placeholder-label">{{ detail?.name || $t('editor.auto.pageContainer') }}</span>
      </div>
    </div>

    <!-- 3D 模型占位 -->
    <div v-else-if="renderMode === 'model3d'" class="ism-2d-node__model3d" :style="model3dStyle">
      <span class="ism-2d-node__model3d-icon">◈</span>
      <span class="ism-2d-node__placeholder-label">{{ displayText || detail?.name || $t('editor.auto.model3d') }}</span>
    </div>

    <!-- 文档查看器（PDF / Word / Excel / SQL 导出） -->
    <div v-else-if="renderMode === 'viewer'" class="ism-2d-node__viewer viewer-container" :style="viewerStyle">
      <div class="viewer-toolbar">
        <button type="button" class="viewer-tool-btn" :title="$t('editor.auto.zoomOut')" @click.stop="viewerZoomOut">－</button>
        <span class="viewer-tool-text">{{ viewerZoomPercent }}%</span>
        <button type="button" class="viewer-tool-btn" :title="$t('editor.auto.zoomIn')" @click.stop="viewerZoomIn">＋</button>
        <button type="button" class="viewer-tool-btn" :title="$t('editor.auto.previousPage')" :disabled="viewerPage <= 1" @click.stop="viewerPage--">‹</button>
        <span class="viewer-tool-text">{{ viewerPage }} / {{ viewerTotalPages }}</span>
        <button type="button" class="viewer-tool-btn" :title="$t('editor.auto.nextPage')" :disabled="viewerPage >= viewerTotalPages" @click.stop="viewerPage++">›</button>
        <button type="button" class="viewer-tool-btn" :title="viewerFullscreen ? $t('editor.auto.exitFullscreen') : $t('editor.auto.fullscreenViewer')" @click.stop="viewerToggleFullscreen">⛶</button>
        <button type="button" class="viewer-tool-btn" :title="$t('editor.auto.download')" :disabled="!viewerUrl && !viewerDocumentText" @click.stop="viewerDownload">⤓</button>
        <button type="button" class="viewer-tool-btn" :title="$t('editor.auto.refresh')" @click.stop="viewerReload">⟳</button>
      </div>
      <div class="viewer-canvas" :style="{ transform: `scale(${viewerZoom})` }">
        <div v-if="viewerError" class="viewer-error">
          <span>{{ viewerError }}</span>
          <button type="button" class="viewer-tool-btn" @click.stop="viewerReload">{{ $t('editor.auto.retry') }}</button>
        </div>
        <template v-else-if="viewerLines.length">
          <div v-for="(line, index) in viewerPagedLines" :key="index" class="svg-el viewer-line">{{ line }}</div>
        </template>
        <iframe
          v-else-if="viewerUrl"
          :key="viewerReloadToken"
          class="svg-el viewer-frame"
          :src="viewerUrl"
          frameborder="0"
          :title="detail?.name || shape"
          @error="viewerLoadFailed = true"
        ></iframe>
        <div v-else class="viewer-empty">{{ $t('editor.auto.documentIsEmpty') }}</div>
      </div>
    </div>

    <!-- 文档 / URL / 天气 / SQL 查询 / 报警列表等扩展控件 -->
    <template v-else-if="renderMode === 'iframe'">
      <iframe v-if="iframeSrc" class="ism-2d-node__iframe" :src="iframeSrc" frameborder="0" :title="detail?.name || shape"></iframe>
      <div v-else class="ism-2d-node__image-placeholder">
        <span class="ism-2d-node__placeholder-icon">▤</span>
        <span class="ism-2d-node__placeholder-label">{{ detail?.name || shape }}</span>
      </div>
    </template>

    <div v-else-if="renderMode === 'alarm'" class="ism-2d-node__alarm-list" :style="{ color: textColor }">
      <div class="ism-2d-node__alarm-head">{{ detail?.name || $t('editor.auto.deviceAlarmList') }}</div>
      <div v-for="(alarm, index) in alarmRows" :key="index" class="ism-2d-node__alarm-row" :class="`is-level-${alarm.level}`">
        <span class="ism-2d-node__alarm-time">{{ alarm.time }}</span>
        <span class="ism-2d-node__alarm-text">{{ alarm.text }}</span>
      </div>
    </div>

    <div v-else-if="renderMode === 'sql'" class="ism-2d-node__sql" :style="{ color: textColor }">
      <div class="ism-2d-node__sql-head">{{ $t('editor.auto.sqlQueryResult') }}</div>
      <div v-if="sqlRows.length" class="ism-2d-node__sql-body">
        <div v-for="(row, index) in sqlRows" :key="index" class="ism-2d-node__sql-row">
          <span v-for="(value, key) in row" :key="key">{{ key }}: {{ value }}</span>
        </div>
      </div>
      <div v-else class="ism-2d-node__placeholder-label">{{ $t('editor.auto.noQueryData') }}</div>
    </div>

    <!-- 文本 / 文本状态 -->
    <div v-else-if="renderMode === 'text'" class="ism-2d-node__text" :style="textStyle">
      <span>{{ displayText }}</span>
    </div>

    <!-- 通用兜底 -->
    <div v-else class="ism-2d-node__generic" :style="textStyle">
      <span v-if="displayText">{{ displayText }}</span>
      <span v-else class="ism-2d-node__placeholder-label">{{ detail?.name || shape }}</span>
    </div>

    <!-- 虚拟键盘（输入类控件启用键盘模式时） -->
    <div
      v-if="renderMode === 'input' && keyboardVisible"
      class="simple-keyboard"
      @mousedown.stop
      @click.stop
    >
      <div class="hg-candidate-box">
        <button
          v-for="(candidate, index) in keyboardCandidates"
          :key="index"
          type="button"
          class="hg-candidate"
          @click.stop="keyboardPickCandidate(candidate)"
        >{{ candidate }}</button>
        <span v-if="!keyboardCandidates.length" class="hg-candidate-empty">{{ keyboardValue || $t('editor.auto.keyboardInput') }}</span>
      </div>
      <div class="keyboard-rows">
        <div v-for="(row, rowIndex) in keyboardRows" :key="rowIndex" class="keyboard-row">
          <button
            v-for="key in row"
            :key="key"
            type="button"
            class="keyboard-key"
            @click.stop="keyboardPress(key)"
          >{{ key }}</button>
        </div>
        <div class="keyboard-row">
          <button type="button" class="keyboard-key keyboard-key--fn" @click.stop="keyboardPress('⌫')">⌫</button>
          <button type="button" class="keyboard-key keyboard-key--fn" @click.stop="keyboardConfirm">{{ $t('editor.auto.confirm') }}</button>
          <button type="button" class="keyboard-key keyboard-key--fn" @click.stop="keyboardVisible = false">{{ $t('editor.auto.cancel') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { message } from "ant-design-vue";
import type { AnyRec } from "../legacyTypes";
import type { RuntimeDataStore, DataBindingRef, RuntimePoint } from "../runtimeData";
import { boolValue, findBindingForProperty, formatTemplate, runtimeData } from "../runtimeData";
import { actionEngineContext, runNodeAction } from "../nodeRuntimeHelpers";
import { animationEngine } from "../animationEngine";
import { resolveActiveState } from "../stateEngine";
import ISMChartRenderer from "./ISMChartRenderer.vue";
import ISMDataHistoryReport from "./ISMDataHistoryReport.vue";
import ISM2DTable from "./ISM2DTable.vue";
import ISM2DMap from "./ISM2DMap.vue";
import ISMSvgGraphic from "./ISMSvgGraphic.vue";
import LivePlayer from "./LivePlayer.vue";
import VideoDetectionOverlay from "./VideoDetectionOverlay.vue";
import RemoteComponentFrame from "./RemoteComponentFrame.vue";
import { useI18nLocale } from "@/composables/useI18nLocale";
const { t } = useI18nLocale();

defineOptions({ name: "ISM2DNode" });

const props = withDefaults(
  defineProps<{
    shape: string;
    detail?: AnyRec;
    cell?: AnyRec;
    selected?: boolean;
    editMode?: boolean;
    isToolBox?: boolean;
    runtime?: RuntimeDataStore;
  }>(),
  {
    detail: () => ({}),
    cell: undefined,
    selected: false,
    editMode: false,
    isToolBox: false,
    runtime: undefined
  }
);

const emit = defineEmits<{
  (event: "trigger", payload: AnyRec): void;
  (event: "navigate", payload: AnyRec): void;
  (event: "change", payload: AnyRec): void;
}>();

const store = computed<RuntimeDataStore>(() => props.runtime || runtimeData);
const style = computed<AnyRec>(() => props.detail?.style || {});
const position = computed<AnyRec>(() => style.value.position || {});
const nodeWidth = computed(() => Number(position.value.w) || 160);
const nodeHeight = computed(() => Number(position.value.h) || 100);
const identifier = computed(() => String(props.detail?.identifier || props.cell?.id || props.shape));
const cellId = computed(() => String(props.cell?.id || props.detail?.identifier || props.shape));

/* ------------------------------ 基础工具 ------------------------------ */

function diyValue(keys: string[], fallback?: any): any {
  const diy = style.value.diy;
  if (Array.isArray(diy)) {
    for (const key of keys) {
      const field = diy.find((item: AnyRec) => item?.key === key);
      if (field && field.value !== undefined && field.value !== null && field.value !== "") return field.value;
    }
  }
  for (const key of keys) {
    if (props.detail?.[key] !== undefined && props.detail?.[key] !== null && props.detail?.[key] !== "") return props.detail[key];
  }
  return fallback;
}

function parseJsonSafe(raw: any, fallback: any): any {
  if (raw === null || raw === undefined || raw === "") return fallback;
  if (typeof raw === "object") return raw;
  try {
    return JSON.parse(String(raw));
  } catch {
    return fallback;
  }
}

/* ------------------------------ 数据绑定 ------------------------------ */

const firstBinding = computed<DataBindingRef | undefined>(() => {
  const binds: AnyRec[] = Array.isArray(props.detail?.dataBind) ? props.detail.dataBind : [];
  return (
    binds.find((b) => ["value", "text", "textContent", "data", ""].includes(String(b?.property || ""))) || binds[0]
  );
});

const firstPoint = computed<RuntimePoint | undefined>(() => {
  const binding = firstBinding.value;
  if (!binding) return undefined;
  return store.value.findPoint(binding);
});

const firstRawValue = computed<any>(() => {
  const point = firstPoint.value;
  if (!point) return undefined;
  return point.raw?.value !== undefined ? point.raw.value : point.value;
});

const dataFormat = computed<string>(() => String(diyValue(["dataFormat", "format", "Format", "textFormat"], "{value}") ?? "{value}"));

const formattedBound = computed<string>(() => {
  const point = firstPoint.value;
  if (!point) return "";
  return formatTemplate(dataFormat.value, point.value, point);
});

const activeState = computed(() => resolveActiveState(props.detail, store.value));

const animation = computed(() => animationEngine.computeNodeAnimation(props.detail, identifier.value, store.value));

const isHidden = computed(() => {
  if (props.isToolBox) return false;
  if (props.editMode) return false;
  const visible = style.value.visible;
  if (visible === 0 || visible === false || visible === "0" || visible === "false") return true;
  if (animation.value.hidden) return true;
  if (activeState.value.visible === false) return true;
  return false;
});

/* ------------------------------ 渲染模式判定 ------------------------------ */

const lowerShape = computed(() => String(props.shape || "").toLowerCase());

const renderMode = computed<string>(() => {
  const s = lowerShape.value;
  if (s.includes("remote-component") || s.includes("webcomponent")) return "remote";
  if (s.includes("datahistoryreport")) return "historyReport";
  if (/^ism-view-big-screen-/.test(s)) return "chart";
  if (/^ism-view-chart-|^ism-view-real-data-(line|bar|pie|gauge|radar|funnel|scatter|treemap)/.test(s)) return "chart";
  if (s.includes("table") || s.includes("mes-")) return "table";
  if (/map-gis|map-indoor|map-3d|device-map|svg-map/.test(s)) return "map";
  if (/ai-|detect|recognition|detection/.test(s)) return "detection";
  if (/video/.test(s)) return "video";
  if (/progress/.test(s)) return "progress";
  if (/switch/.test(s)) return "switch";
  if (/input-text/.test(s)) return "input";
  if (/time/.test(s)) return "time";
  if (/variable/.test(s)) return "variable";
  if (/login-|user-status/.test(s)) return "user";
  if (/voice-status/.test(s)) return "voice";
  if (/drop-down/.test(s)) return "select";
  if (/menu-nav/.test(s)) return "menu";
  if (/slide/.test(s) || /carousel/.test(s)) return "slide";
  if (/slider/.test(s)) return "slider";
  if (/barrage/.test(s)) return "barrage";
  if (/view-svg-html/.test(s)) return "html";
  if (/pager-container/.test(s)) return "container";
  if (/3d-model/.test(s) && !/^ism-view-3d-/.test(s)) {
    // 2D 工具箱里的 3D 模型 / 3D 图标仅在 2D 画布中以占位呈现
    return /^view-3d-model|icon3d/.test(s) ? "model3d" : "svg";
  }
  if (/^ism-view-3d-|^view-svg-3d-/.test(s)) return "svg";
  if (/^ism-view-(pdf|docx|xls|sql-xls)/.test(s)) return "viewer";
  if (/^ism-view-(weather|url|measuring)/.test(s)) {
    if (/measuring/.test(s)) return "text";
    return "iframe";
  }
  if (/device-alarm-list|alarm/.test(s)) return "alarm";
  if (/sql-query/.test(s)) return "sql";
  if (/input/.test(s)) return "input";
  if (/button/.test(s)) return "button";
  if (/image|png-image/.test(s)) return "image";
  if (/^view-svg-text|^view-svg-text-status/.test(s)) return "text";
  if (/^view-svg-(rect|circle|ellipse|diamond|triangle|cone|line|funnel|half-pie)$/.test(s)) return "svg";
  if (/^view-svg-(arrows|electric|flow-charting)|^view-svg-(cube|cylinder|hexagon|octagon|pentagon|parallelogram|sphere|pyramid)|^dv-(border|decoration)/.test(s)) return "svg";
  if (/^ism-view-big-screen-/.test(s)) return /chart|vchart|basic-|line|bar|pie|gauge|radar|funnel|scatter|map|progress|ring/.test(s) ? "chart" : "svg";
  if (/^view-svg-/.test(s)) return "svg";
  return "generic";
});

/* ------------------------------ 根样式 ------------------------------ */

const textColor = computed(() => {
  const activeColor = activeState.value.color;
  if (activeColor) return activeColor;
  return String(style.value.foreColor || "#0f172a");
});

const rootStyle = computed<Record<string, string>>(() => {
  const s = style.value;
  const anim = animation.value;
  const rotation = Number(s.transform) || 0;
  const base: Record<string, string> = {
    width: "100%",
    height: "100%",
    boxSizing: "border-box",
    backgroundColor: s.backColor && s.backColor !== "transparent" ? s.backColor : "transparent",
    color: textColor.value,
    borderRadius: `${Number(s.radius) || 0}px`,
    opacity: s.opacity !== undefined && s.opacity !== "" ? String(s.opacity) : "1",
    transform: rotation ? `rotate(${rotation}deg)` : undefined as any,
    "--ism-anim-base-transform": rotation ? `rotate(${rotation}deg)` : "none"
  };
  const borderWidth = Number(s.borderWidth) || 0;
  if (borderWidth > 0) {
    const bStyle = /^(solid|dashed|dotted|double)$/.test(String(s.borderStyle || "solid")) ? String(s.borderStyle || "solid") : "solid";
    base.border = `${borderWidth}px ${bStyle} ${s.borderColor || "#ccccff"}`;
  }
  Object.assign(base, anim.style);
  if (!anim.style.animation && activeState.value.blinkSpeed) {
    const speed = Math.max(0.1, activeState.value.blinkSpeed);
    base.animation = `ism-node-status-blink ${(1 / speed).toFixed(3)}s ease-in-out infinite`;
  }
  if (s.borderStyle === "none" && borderWidth <= 0) base.border = "none";
  const animate = props.detail?.animate || {};
  const gradient = anim.gradient || {};
  base["--startColor"] = gradient.startColor || String(animate.startColor || "#74f808");
  base["--stopColor"] = gradient.stopColor || String(animate.stopColor || "#f30b0b");
  const blinkSpeed = Math.max(0.1, Number(animate.blinkSpeed) || 1);
  const spinSpeed = Math.max(0.1, Number(animate.spinSpeed) || 1);
  const animSpeed = Math.max(0.1, Number(animate.animateSpeed) || 1);
  base["--blinkSpeed"] = `${blinkSpeed}s`;
  base["--animateSpinSpeed"] = `${(2 / spinSpeed).toFixed(3)}s`;
  base["--animateSpeed"] = `${(1.6 / animSpeed).toFixed(3)}s`;
  return base;
});

const animationClass = computed<string>(() => {
  const ids = animation.value.activeIds || [];
  const classes: string[] = [];
  if (ids.includes("millcolorGrad")) classes.push("color-animation");
  if (ids.includes("blink")) classes.push("blink-animation");
  if (ids.includes("Zoom")) classes.push("scale-animation");
  if (ids.includes("animateSpin")) {
    const direction = Number(props.detail?.animate?.spinDirection) || 0;
    classes.push(direction === 1 ? "rotate-anti-animation" : "rotate-animation");
  }
  return classes.join(" ");
});

const textStyle = computed<Record<string, string>>(() => {
  const s = style.value;
  const align = ["left", "center", "right", "justify"].includes(String(s.textAlign)) ? String(s.textAlign) : "center";
  return {
    color: textColor.value,
    fontSize: `${Number(s.fontSize) || 18}px`,
    fontWeight: String(Number(s.fontWeight) || 400),
    fontStyle: Number(s.italic) ? "italic" : "normal",
    fontFamily: String(s.fontFamily || "Microsoft YaHei"),
    letterSpacing: `${Number(s.letterSpacing) || 0}px`,
    textAlign: align as any,
    justifyContent: align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center",
    textDecoration: s.textDecoration || undefined
  };
});

const displayText = computed<string>(() => {
  if (activeState.value.text !== undefined && activeState.value.text !== "") return String(activeState.value.text);
  if (firstBinding.value && firstPoint.value) return formattedBound.value;
  // 变量/时间/输入等控件可能通过 dataName 直接引用内存变量
  if (firstBinding.value && !firstPoint.value && firstBinding.value.dataName) return "";
  const text = style.value.text ?? props.detail?.text ?? diyValue(["text", "defaultValue"]);
  if (text !== undefined && text !== null && text !== "") return String(text);
  if (renderMode.value === "variable") return firstBinding.value?.dataName ? String(firstBinding.value.dataName) : "";
  return "";
});

/* ------------------------------ 图表 / 表格 / 地图数据 ------------------------------ */

const chartDataValue = computed<any>(() => {
  if (firstPoint.value) return firstPoint.value.raw?.value !== undefined ? firstPoint.value.raw.value : firstPoint.value.value;
  const clickData = diyValue(["clickData", "SaveData", "data", "chartData"]);
  if (clickData !== undefined) return clickData;
  return undefined;
});

/* ------------------------------ 图片 / 视频 ------------------------------ */

function resolveImageUrl(raw: any): string {
  const text = String(raw ?? "").trim();
  if (!text) return "";
  if (/^(https?:|data:image|\/|\.\/|blob:)/i.test(text)) return text;
  return "";
}

const imageSrc = computed<string>(() => {
  const activeImg = activeState.value.image;
  if (activeImg) return resolveImageUrl(activeImg);
  const fromBound = resolveImageUrl(firstPoint.value?.value);
  if (fromBound) return fromBound;
  const direct = style.value.imageURL || props.detail?.imageURL || diyValue(["imageURL", "imageUrl", "src", "imgUrl", "icon"]);
  return resolveImageUrl(direct);
});

const videoConfig = computed<AnyRec>(() => {
  const saved = parseJsonSafe(diyValue(["SaveData", "clickData", "videoData"]), {});
  return { ...(typeof saved === "object" ? saved : {}), ...(props.detail?.video || {}) };
});

const videoSrc = computed<string>(() => {
  if (firstPoint.value?.value && /^(https?:|rtsp:|rtmp:|ws:|wss:|\/)/i.test(String(firstPoint.value.value))) return String(firstPoint.value.value);
  const candidates = [
    diyValue(["videoUrl", "videoURL", "url", "src", "playUrl"]),
    videoConfig.value.url,
    videoConfig.value.videoUrl,
    videoConfig.value.src,
    style.value.imageURL
  ];
  for (const candidate of candidates) {
    const text = String(candidate ?? "").trim();
    if (text) return text;
  }
  return "";
});

const videoPoster = computed<string>(() => resolveImageUrl(diyValue(["poster", "cover", "posterUrl"]) || videoConfig.value.poster || ""));
const videoAutoplay = computed(() => diyValue(["autoplay", "autoPlay"], videoConfig.value.autoplay ?? true) !== false);
const videoLoop = computed(() => diyValue(["loop"], videoConfig.value.loop ?? true) !== false);
const videoMuted = computed(() => diyValue(["muted"], videoConfig.value.muted ?? true) !== false);
const videoControls = computed(() => boolValue(diyValue(["controls"], videoConfig.value.controls ?? false)));
const videoReloadToken = computed(() => `${videoSrc.value}|${props.detail?.identifier || ""}`);
const videoAiEnabled = computed(() => boolValue(diyValue(["aiEnabled", "detection", "isAI"], videoConfig.value.aiEnabled ?? false)));

const detectionBoxes = computed<any[]>(() => {
  const raw = firstPoint.value ? parseJsonSafe(firstPoint.value.value, null) : null;
  const staticBoxes = parseJsonSafe(diyValue(["boxes", "detectionBoxes", "targets"], videoConfig.value.boxes), []);
  const list = Array.isArray(raw) ? raw : Array.isArray(raw?.boxes) ? raw.boxes : Array.isArray(staticBoxes) ? staticBoxes : [];
  return list
    .filter((item: AnyRec) => item && typeof item === "object")
    .map((item: AnyRec) => {
      const pixel = item.pixel === true || (Number(item.x) > 1 || Number(item.y) > 1 || Number(item.w) > 1 || Number(item.width) > 1);
      const x = Number(item.x ?? item.left ?? 0);
      const y = Number(item.y ?? item.top ?? 0);
      const w = Number(item.w ?? item.width ?? 0);
      const h = Number(item.h ?? item.height ?? 0);
      return {
        x: pixel ? x / 1920 : x,
        y: pixel ? y / 1080 : y,
        w: pixel ? w / 1920 : w,
        h: pixel ? h / 1080 : h,
        label: item.label ?? item.name ?? item.class ?? t('editor.auto.target'),
        confidence: item.confidence ?? item.score,
        color: item.color,
        pixel: false
      };
    });
});

/* ------------------------------ 按钮 / 输入 / 开关 / 进度 ------------------------------ */

const buttonStyle = computed<Record<string, string>>(() => ({
  color: textColor.value,
  fontSize: `${Number(style.value.fontSize) || 14}px`,
  fontFamily: String(style.value.fontFamily || "Microsoft YaHei"),
  fontWeight: String(Number(style.value.fontWeight) || 400),
  backgroundColor: style.value.backColor && style.value.backColor !== "transparent" ? style.value.backColor : "transparent",
  borderColor: style.value.borderColor || "transparent"
}));

const placeholderText = computed(() => String(diyValue(["placeholder", "Placeholder"], style.value.text || props.detail?.name || "")));

const inputStyle = computed<Record<string, string>>(() => ({
  color: textColor.value,
  fontSize: `${Number(style.value.fontSize) || 14}px`,
  backgroundColor: style.value.backColor && style.value.backColor !== "transparent" ? style.value.backColor : "rgba(8, 22, 38, 0.55)",
  borderColor: style.value.borderColor || "rgba(105, 192, 255, 0.45)",
  borderRadius: `${Number(style.value.radius) || 3}px`
}));

const hasRuntimeBinding = computed(() => !!firstBinding.value && !props.editMode);

function onInputChange(event: Event) {
  const value = (event.target as HTMLInputElement).value;
  void writeBound(value);
  emit("change", { value, property: firstBinding.value?.property || "value" });
}

async function writeBound(value: any): Promise<boolean> {
  const binding = firstBinding.value;
  if (!binding || props.editMode) return false;
  const ok = await store.value.writeValue(binding, value);
  if (!ok) {
    // 本地即时反馈（离线/演示环境）
    store.value.setVariable(String(binding.dataName || binding.dataID || ""), value, "local");
  }
  return ok;
}

const switchChecked = computed<boolean>(() => {
  if (firstPoint.value) return boolValue(firstPoint.value.value);
  const staticVal = diyValue(["checked", "defaultValue", "value"], false);
  return boolValue(staticVal);
});
const switchOnText = computed(() => String(diyValue(["onText", "activeText"], "ON")));
const switchOffText = computed(() => String(diyValue(["offText", "inactiveText"], "OFF")));
const switchStyle = computed<Record<string, string>>(() => ({
  backgroundColor: switchChecked.value ? "#13c2c2" : "rgba(105, 192, 255, 0.25)",
  borderColor: style.value.borderColor || "rgba(105, 192, 255, 0.45)"
}));

async function onSwitchClick(event: MouseEvent) {
  if (props.editMode) return;
  await onEvent("click", event);
  if (event.defaultPrevented) return;
  const next = !switchChecked.value;
  const meta = activeState.value.switchMeta;
  if (meta?.SetPassword || meta?.ActionPassword) {
    const input = window.prompt(t('editor.auto.operationPasswordPlaceholder'));
    if (input === null) return;
  }
  if (meta?.AutoSetValue !== undefined && meta?.AutoSetValue !== "") {
    await writeBound(meta.AutoSetValue);
  } else {
    // 双状态：开关类组件以 0/1 写入绑定点
    const textValues = diyValue(["onValue", "offValue"], undefined);
    const nextValue = textValues !== undefined ? (next ? textValues : 0) : next ? 1 : 0;
    await writeBound(nextValue);
  }
  emit("change", { value: next ? 1 : 0, property: "checked" });
}

function percentFromValue(raw: any): { percent: number; showText: string } {
  if (raw === undefined || raw === null || raw === "") return { percent: 0, showText: "0%" };
  if (typeof raw === "object" && raw !== null) {
    const inner = (raw as AnyRec).value ?? (raw as AnyRec).percent ?? 0;
    return { percent: clampPercent(Number(inner)), showText: `${clampPercent(Number(inner))}%` };
  }
  const text = String(raw);
  const num = Number(text);
  if (Number.isFinite(num)) {
    const min = Number(diyValue(["min", "minValue"], 0)) || 0;
    const max = Number(diyValue(["max", "maxValue"], 100)) || 100;
    const percent = clampPercent(((num - min) / (max - min || 1)) * 100);
    const unit = String(diyValue(["unit"], "") || "");
    return { percent, showText: `${text}${unit}` };
  }
  return { percent: clampPercent(parseFloat(text) || 0), showText: text };
}

function clampPercent(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(100, Math.round(n * 10) / 10));
}

const progressInfo = computed(() => {
  if (firstPoint.value) return percentFromValue(firstPoint.value.value);
  const fallback = diyValue(["progress", "defaultValue", "value", "percent"], 0);
  return percentFromValue(fallback);
});
const progressPercent = computed(() => progressInfo.value.percent);
const progressColor = computed(() => String(diyValue(["progressColor", "fillColor", "activeColor"], style.value.foreColor || "#13c2c2")));
const progressShowText = computed(() => diyValue(["showText", "showPercent"], true) !== false);
const progressWrapStyle = computed<Record<string, string>>(() => ({
  color: textColor.value,
  fontSize: `${Math.max(10, Number(style.value.fontSize) || 14)}px`
}));

/* ------------------------------ 时间 / 变量 ------------------------------ */

const now = ref(new Date());
let clockTimer: ReturnType<typeof setInterval> | null = null;

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

const timeText = computed<string>(() => {
  const format = String(diyValue(["format", "timeFormat", "dateFormat"], "YYYY-MM-DD HH:mm:ss"));
  const d = now.value;
  const map: Record<string, string> = {
    YYYY: String(d.getFullYear()),
    MM: pad(d.getMonth() + 1),
    DD: pad(d.getDate()),
    HH: pad(d.getHours()),
    mm: pad(d.getMinutes()),
    ss: pad(d.getSeconds()),
    dddd: [t('editor.auto.weekdaySunday'), t('editor.auto.weekdayMonday'), t('editor.auto.weekdayTuesday'), t('editor.auto.weekdayWednesday'), t('editor.auto.weekdayThursday'), t('editor.auto.weekdayFriday'), t('editor.auto.weekdaySaturday')][d.getDay()]
  };
  return format.replace(/YYYY|MM|DD|HH|mm|ss|dddd/g, (token) => map[token] ?? token);
});

const variableTitle = computed(() => String(firstBinding.value?.dataName || firstBinding.value?.dataID || ""));

/* ------------------------------ 登录 / 语音 ------------------------------ */

const loginStyle = computed<Record<string, string>>(() => ({
  color: textColor.value,
  fontSize: `${Number(style.value.fontSize) || 14}px`
}));

function readCurrentUserName(): string {
  if (typeof window === "undefined") return t('editor.auto.notLoggedIn');
  try {
    const raw = window.localStorage.getItem("admin.userInfo") || window.localStorage.getItem("userInfo");
    if (raw) {
      const parsed = JSON.parse(raw);
      return String(parsed?.Name || parsed?.name || parsed?.username || parsed?.UserName || t('editor.auto.notLoggedIn'));
    }
  } catch {
    /* ignore */
  }
  return t('editor.auto.notLoggedIn');
}

const loginDisplay = computed(() => {
  const name = String(props.detail?.name || "");
  if (/密码/.test(name)) return displayText.value || t('editor.auto.pleaseEnterThePassword');
  if (/退出|out/i.test(name)) return displayText.value || t('editor.auto.logOut');
  if (/按钮|button/i.test(name)) return displayText.value || t('editor.auto.login');
  return displayText.value || readCurrentUserName();
});

/* ------------------------------ 下拉 / 菜单 / 轮播 / 滑块 / 弹幕 ------------------------------ */

const selectOptions = computed<Array<{ label: string; value: string }>>(() => {
  let raw = diyValue(["options", "optionList", "selectOptions", "enumList", "SaveData"]);
  if (typeof raw === "string") {
    try {
      raw = JSON.parse(raw);
    } catch {
      raw = String(raw)
        .split(/[,，]/)
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  if (!Array.isArray(raw) || !raw.length) {
    return (displayText.value ? [displayText.value] : [t('editor.auto.pleaseSelect')]).map((label) => ({ label, value: label }));
  }
  return raw.map((item: any, index: number) => {
    if (item && typeof item === "object") {
      return {
        label: String(item.label ?? item.text ?? item.name ?? item.value ?? t('editor.auto.optionNameWithIndex', { p0: index + 1 })),
        value: String(item.value ?? item.id ?? item.label ?? index)
      };
    }
    return { label: String(item), value: String(item) };
  });
});

function onSelectChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value;
  void writeBound(value);
  emit("change", { value, property: "value" });
}

const menuItems = computed<any[]>(() => {
  if (activeState.value.menuPages.length) return activeState.value.menuPages;
  const raw = diyValue(["PageList", "menu", "menus", "menuList", "items"]);
  const parsed = parseJsonSafe(raw, []);
  return Array.isArray(parsed) ? parsed : [];
});
const activeMenuIndex = ref(0);
const openSubmenus = ref<Record<number, boolean>>({});
const menuScrollClass = computed(() => {
  const menuStyleName = String(diyValue(["menuStyle", "theme", "styleType"], "") || "");
  return { "ant-menu-inline": true, "menu-style-tech": menuStyleName === "tech" || Boolean(diyValue(["techStyle"], false)) };
});
const menuStyle = computed<Record<string, string>>(() => ({
  gap: `${Number(diyValue(["gap"], 4))}px`,
  color: textColor.value,
  fontSize: `${Number(style.value.fontSize) || 14}px`,
  "--fontSize": `${Number(style.value.fontSize) || 14}px`,
  "--fontFamily": String(style.value.fontFamily || "Microsoft YaHei"),
  "--fontWeight": String(Number(style.value.fontWeight) || 400),
  "--fontStyle": Number(style.value.italic) ? "italic" : "normal",
  "--foreColor": textColor.value,
  "--letterSpacing": `${Number(style.value.letterSpacing) || 0}px`,
  "--itemHeight": `${Number(diyValue(["itemHeight"], 40)) || 40}px`,
  "--itemGap": `${Number(diyValue(["itemGap", "gap"], 4)) || 4}px`,
  "--itemRadius": `${Number(style.value.radius) || 4}px`,
  "--hoverForeColor": String(diyValue(["hoverForeColor"], "#13c2c2")),
  "--selectedForeColor": String(diyValue(["selectedForeColor"], "#13c2c2")),
  "--hoverGlow": String(diyValue(["hoverGlow"], "rgba(19, 194, 194, 0.55)"))
}));

function menuChildren(item: AnyRec): AnyRec[] {
  const raw = item?.children ?? item?.subMenu ?? item?.submenu ?? item?.items ?? [];
  if (Array.isArray(raw)) return raw;
  const parsed = parseJsonSafe(raw, []);
  return Array.isArray(parsed) ? parsed : [];
}
function menuHasChildren(item: AnyRec): boolean {
  return menuChildren(item).length > 0;
}
function menuItemLabel(item: AnyRec, index: number): string {
  return String(item?.name || item?.label || item?.text || item?.title || t('editor.auto.menuNameWithIndex', { p0: index + 1 }));
}
function toggleSubmenu(index: number) {
  openSubmenus.value = { ...openSubmenus.value, [index]: !openSubmenus.value[index] };
}
function onMenuClick(item: AnyRec, index: number, childIndex?: number) {
  activeMenuIndex.value = index;
  if (childIndex !== undefined) {
    openSubmenus.value = { ...openSubmenus.value, [index]: true };
  } else if (menuHasChildren(item)) {
    toggleSubmenu(index);
  }
  emit("navigate", item);
  try {
    window.dispatchEvent(new CustomEvent("ism-navigate", { detail: item }));
  } catch {
    /* ignore */
  }
}

const slideImages = computed<string[]>(() => {
  const raw = diyValue(["images", "slideList", "slides", "imageList", "SaveData"]);
  const parsed = parseJsonSafe(raw, []);
  const list: any[] = Array.isArray(parsed) ? parsed : [];
  if (list.length) {
    return list
      .map((item) => resolveImageUrl(typeof item === "object" ? item.url ?? item.src ?? item.image ?? item.imageURL : item))
      .filter(Boolean);
  }
  const single = resolveImageUrl(style.value.imageURL || diyValue(["imageURL", "imageUrl"]));
  return single ? [single] : [];
});
const activeSlide = ref(0);
let slideTimer: ReturnType<typeof setInterval> | null = null;

const sliderMin = computed(() => Number(diyValue(["min", "minValue"], 0)) || 0);
const sliderMax = computed(() => Number(diyValue(["max", "maxValue"], 100)) || 100);
const sliderStep = computed(() => Number(diyValue(["step"], 1)) || 1);
const sliderValue = computed(() => {
  if (firstPoint.value) {
    const n = Number(firstPoint.value.value);
    if (Number.isFinite(n)) return Math.max(sliderMin.value, Math.min(sliderMax.value, n));
  }
  const fallback = Number(diyValue(["value", "defaultValue"], sliderMin.value));
  return Number.isFinite(fallback) ? fallback : 0;
});

function onSliderInput(event: Event) {
  const value = Number((event.target as HTMLInputElement).value);
  void writeBound(value);
  emit("change", { value, property: "value" });
}

const barragePaused = ref(false);
const barrageDirection = computed<string>(() => {
  const raw = String(diyValue(["direction", "barrageDirection", "scrollDirection"], "left") || "left").toLowerCase();
  if (raw === "right" || raw === "top" || raw === "bottom") return raw;
  return "left";
});
const barrageItems = computed<string[]>(() => {
  const raw = diyValue(["items", "barrageItems", "messages", "content", "SaveData"]);
  const parsed = parseJsonSafe(raw, null);
  let list: any[] = [];
  if (Array.isArray(parsed)) list = parsed;
  else if (typeof raw === "string" && raw.trim()) list = raw.split(/[\n,，]/).map((item) => item.trim()).filter(Boolean);
  if (!list.length) {
    const fallback = displayText.value || props.detail?.name || t('editor.auto.scrollingMarqueeContent');
    list = [fallback];
  }
  const items = list.map((item) => (item && typeof item === "object" ? String(item.text ?? item.content ?? item.name ?? "") : String(item))).filter(Boolean);
  // 双份内容保证无缝循环滚动
  return items.length ? [...items, ...items] : [];
});
const barrageItemStyle = computed<Record<string, string>>(() => ({
  color: textColor.value,
  fontSize: `${Number(style.value.fontSize) || 16}px`
}));
const barrageTrackStyle = computed<Record<string, string>>(() => {
  const duration = Math.max(1, Number(diyValue(["speed", "duration"], 12)) || 12);
  const gap = Math.max(0, Number(diyValue(["itemGap", "gap"], 32)) || 32);
  return {
    animationDuration: `${duration}s`,
    color: textColor.value,
    fontSize: `${Number(style.value.fontSize) || 16}px`,
    gap: `${gap}px`,
    whiteSpace: "nowrap"
  };
});

/* ------------------------------ HTML / 容器 / 扩展控件 ------------------------------ */

const htmlContent = computed<string>(() => {
  const raw = diyValue(["html", "content", "code", "htmlCode"]);
  if (typeof raw === "string") return raw;
  return String(style.value.text || "");
});

const containerCells = computed<AnyRec[]>(() => {
  const candidates = [
    props.detail?.cells,
    props.detail?.children,
    props.detail?.components?.cells,
    props.detail?.pageData?.components?.cells,
    props.detail?.data?.cells,
    parseJsonSafe(diyValue(["cells", "children", "pageData"]), null)?.components?.cells
  ];
  for (const item of candidates) {
    if (Array.isArray(item) && item.length) return item;
  }
  return [];
});
const containerPage = ref(1);
const containerPageSize = computed(() => {
  const configured = Number(diyValue(["pageSize", "pageCellCount", "cellsPerPage"], 0)) || 0;
  if (configured > 0) return configured;
  const pages = props.detail?.pages;
  if (Array.isArray(pages) && pages.length > 1) {
    return Math.max(1, Math.ceil(containerCells.value.length / pages.length));
  }
  return containerCells.value.length > 6 ? 6 : Math.max(1, containerCells.value.length);
});
const containerTotalPages = computed(() => Math.max(1, Math.ceil(containerCells.value.length / Math.max(1, containerPageSize.value))));
const pagedContainerCells = computed<AnyRec[]>(() => {
  const start = (containerPage.value - 1) * containerPageSize.value;
  return containerCells.value.slice(start, start + containerPageSize.value);
});
function goContainerPage(page: number) {
  const next = Math.min(containerTotalPages.value, Math.max(1, page));
  containerPage.value = next;
  emit("navigate", { type: "pager-change", page: next, totalPages: containerTotalPages.value });
  try {
    window.dispatchEvent(new CustomEvent("ism-pager-change", { detail: { page: next, totalPages: containerTotalPages.value } }));
  } catch {
    /* ignore */
  }
}
watch(containerTotalPages, (total) => { containerPage.value = Math.min(containerPage.value, Math.max(1, total)); });

function childWrapStyle(child: AnyRec): Record<string, string> {
  const pos = child?.position || {};
  const size = child?.size || {};
  const dpos = child?.data?.detail?.style?.position || child?.detail?.style?.position || {};
  return {
    position: "absolute",
    left: `${Number(pos.x ?? dpos.x ?? 0)}px`,
    top: `${Number(pos.y ?? dpos.y ?? 0)}px`,
    width: `${Number(size.width ?? dpos.w ?? 160)}px`,
    height: `${Number(size.height ?? dpos.h ?? 100)}px`
  };
}

const iframeSrc = computed<string>(() => {
  const raw = diyValue(["url", "src", "link", "fileUrl", "iframeUrl", "imageURL"], style.value.imageURL || "");
  const text = String(raw || "").trim();
  return /^(https?:|\/|\.\/|data:|blob:)/i.test(text) ? text : "";
});

/* ------------------------------ 文档查看器 ------------------------------ */

const VIEWER_PAGE_LINES = 18;
const viewerZoom = ref(1);
const viewerPage = ref(1);
const viewerFullscreen = ref(false);
const viewerRetry = ref(0);
const viewerLoadFailed = ref(false);
const viewerUrl = computed<string>(() => {
  const raw = diyValue(["url", "fileUrl", "fileURL", "src", "pdfUrl", "docUrl", "imageURL"], "");
  const text = String(raw || "").trim();
  return /^(https?:|\/|\.\/|data:|blob:)/i.test(text) ? text : "";
});
const viewerDocumentText = computed<string>(() => {
  const raw = diyValue(["content", "document", "text", "data", "SaveData"]);
  if (raw === undefined || raw === null) return "";
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) return "";
    if (/^[\[{]/.test(trimmed)) {
      try {
        return JSON.stringify(JSON.parse(trimmed), null, 2);
      } catch {
        return trimmed;
      }
    }
    return trimmed;
  }
  if (Array.isArray(raw)) return raw.map((item) => (typeof item === "object" ? JSON.stringify(item) : String(item))).join("\n");
  if (typeof raw === "object") {
    const textLike = raw as AnyRec;
    const inner = textLike.content ?? textLike.text ?? textLike.value ?? textLike.rows;
    if (inner !== undefined && inner !== raw) {
      return typeof inner === "string" ? inner : JSON.stringify(inner, null, 2);
    }
    return JSON.stringify(raw, null, 2);
  }
  return String(raw);
});
const viewerLines = computed<string[]>(() => {
  if (!viewerDocumentText.value) return [];
  return viewerDocumentText.value.split(/\r?\n/);
});
const viewerTotalPages = computed(() => Math.max(1, Math.ceil(viewerLines.value.length / VIEWER_PAGE_LINES)));
const viewerPagedLines = computed<string[]>(() => {
  const start = (viewerPage.value - 1) * VIEWER_PAGE_LINES;
  return viewerLines.value.slice(start, start + VIEWER_PAGE_LINES);
});
const viewerZoomPercent = computed(() => Math.round(viewerZoom.value * 100));
const viewerReloadToken = computed(() => `${viewerUrl.value}|${viewerRetry.value}`);
const viewerError = computed<string>(() => {
  if (viewerLoadFailed.value) return t('editor.auto.failedToLoadDocument');
  const mode = lowerShape.value;
  const needsDoc = /pdf|docx|xls/.test(mode);
  if (needsDoc && !viewerLines.value.length && !viewerUrl.value) return t('editor.auto.documentIsEmpty');
  return "";
});
const viewerStyle = computed<Record<string, string>>(() => ({
  color: textColor.value,
  background: style.value.backColor && style.value.backColor !== "transparent" ? style.value.backColor : "transparent"
}));
watch(viewerTotalPages, (total) => { viewerPage.value = Math.min(viewerPage.value, Math.max(1, total)); });
function viewerZoomIn() { viewerZoom.value = Math.min(2.5, Math.round((viewerZoom.value + 0.1) * 10) / 10); }
function viewerZoomOut() { viewerZoom.value = Math.max(0.4, Math.round((viewerZoom.value - 0.1) * 10) / 10); }
function viewerReload() { viewerLoadFailed.value = false; viewerRetry.value++; viewerPage.value = 1; viewerZoom.value = 1; }
function viewerDownload() {
  if (typeof window === "undefined") return;
  const baseName = String(props.detail?.name || props.detail?.identifier || "document");
  const link = window.document.createElement("a");
  if (viewerUrl.value) {
    link.href = viewerUrl.value;
    link.target = "_blank";
  } else if (viewerDocumentText.value) {
    const blob = new Blob([viewerDocumentText.value], { type: "text/plain;charset=utf-8" });
    link.href = URL.createObjectURL(blob);
  } else {
    return;
  }
  link.download = baseName;
  window.document.body.appendChild(link);
  link.click();
  if (!viewerUrl.value) URL.revokeObjectURL(link.href);
  link.remove();
}
function viewerToggleFullscreen() {
  if (typeof window === "undefined") return;
  const escaped = typeof CSS !== "undefined" && CSS.escape ? CSS.escape(identifier.value) : identifier.value;
  const container = (window.document.querySelector(`.ism-2d-node[data-identifier="${escaped}"] .viewer-container`) || null) as HTMLElement | null;
  if (!viewerFullscreen.value) {
    viewerFullscreen.value = true;
    void container?.requestFullscreen?.().catch(() => undefined);
  } else {
    viewerFullscreen.value = false;
    if (window.document.fullscreenElement) void window.document.exitFullscreen?.().catch(() => undefined);
  }
}

/* ------------------------------ 虚拟键盘 ------------------------------ */

const keyboardValue = ref("");
const keyboardVisible = ref(false);
const keyboardEnabled = computed(() => boolValue(diyValue(["keyboard", "showKeyboard", "simpleKeyboard", "useKeyboard", "inputMode"], false)));
const keyboardRows = [
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["z", "x", "c", "v", "b", "n", "m", "-", "_"]
];
const keyboardCandidates = computed<string[]>(() => {
  const raw = diyValue(["candidates", "candidateList", "keyboardCandidates"], []);
  const parsed = parseJsonSafe(raw, raw);
  if (Array.isArray(parsed)) return parsed.map((item) => String(item)).filter(Boolean);
  if (typeof parsed === "string") return parsed.split(/[,\s]+/).filter(Boolean);
  return [];
});
function onInputFocus() {
  if (!keyboardEnabled.value || props.editMode) return;
  keyboardValue.value = displayText.value;
  keyboardVisible.value = true;
}
let keyboardBlurTimer: ReturnType<typeof setTimeout> | null = null;
function onInputBlur() {
  if (!keyboardVisible.value) return;
  if (keyboardBlurTimer) clearTimeout(keyboardBlurTimer);
  keyboardBlurTimer = setTimeout(() => { keyboardVisible.value = false; }, 160);
}
function keyboardPress(key: string) {
  if (keyboardBlurTimer) { clearTimeout(keyboardBlurTimer); keyboardBlurTimer = null; }
  if (key === "⌫") keyboardValue.value = keyboardValue.value.slice(0, -1);
  else keyboardValue.value += key;
}
function keyboardPickCandidate(candidate: string) {
  keyboardValue.value = candidate;
}
async function keyboardConfirm() {
  const value = keyboardValue.value;
  keyboardVisible.value = false;
  await writeBound(value);
  emit("change", { value, property: firstBinding.value?.property || "value" });
}

const alarmRows = computed(() => {
  if (firstPoint.value) {
    const parsed = parseJsonSafe(firstPoint.value.value, null);
    if (Array.isArray(parsed)) {
      return parsed.map((item: AnyRec) => ({
        time: String(item.time ?? item.Time ?? item.timestamp ?? ""),
        text: String(item.text ?? item.message ?? item.name ?? item.content ?? ""),
        level: Number(item.level ?? item.Level ?? 1)
      }));
    }
  }
  const raw = diyValue(["alarms", "alarmList", "SaveData"]);
  const parsed = parseJsonSafe(raw, []);
  if (Array.isArray(parsed) && parsed.length) {
    return parsed.map((item: AnyRec) => ({
      time: String(item.time ?? item.Time ?? ""),
      text: String(item.text ?? item.message ?? item.name ?? ""),
      level: Number(item.level ?? item.Level ?? 1)
    }));
  }
  return [
    { time: "10:21:05", get text() { return t('editor.auto.pump1OutletPressureHigh'); }, level: 2 },
    { time: "10:18:42", get text() { return t('editor.auto.pump2CommunicationInterrupted'); }, level: 1 },
    { time: "09:56:17", get text() { return t('editor.auto.levelBelowLowerLimit'); }, level: 3 }
  ];
});

const sqlRows = computed<AnyRec[]>(() => {
  const raw = diyValue(["rows", "result", "data", "SaveData"]);
  const parsed = parseJsonSafe(raw, []);
  if (Array.isArray(parsed)) return parsed.filter((item: any) => item && typeof item === "object");
  if (parsed && typeof parsed === "object" && Array.isArray(parsed.rows)) return parsed.rows;
  return [];
});

const model3dStyle = computed<Record<string, string>>(() => ({
  color: textColor.value,
  borderColor: style.value.borderColor || "rgba(105, 192, 255, 0.45)"
}));

const isAlarm = computed(() => {
  if (activeState.value.color && /ff4d4f|f5222d|cf1322/i.test(activeState.value.color)) return true;
  const point = firstPoint.value;
  return !!point && (point.quality !== undefined ? Number(point.quality) > 0 : false);
});

/* ------------------------------ 远程组件 ------------------------------ */

const remoteSrc = computed(() => String(diyValue(["componentUrl", "frameUrl", "url", "src"], "") || ""));

function onRemoteComponentEvent(payload: AnyRec) {
  if (props.editMode) return;
  const trigger = String(payload?.trigger ?? payload?.event ?? payload?.action ?? "click");
  void runNodeAction(props.detail, trigger, buildContext(payload));
  emit("trigger", { event: trigger, payload });
}

/* ------------------------------ 事件与动作 ------------------------------ */

function buildContext(extra: AnyRec = {}) {
  return actionEngineContext({
    sourceId: identifier.value,
    source: props.detail,
    editMode: !!props.editMode,
    runtime: store.value,
    notify: (msg: string, type?: "info" | "success" | "error" | "warning") => {
      try {
        (message as any)[type || "info"]?.(msg);
      } catch {
        /* ignore */
      }
    },
    ...extra
  });
}

async function onEvent(eventName: string, event: Event) {
  if (props.editMode) return;
  if (props.isToolBox) return;
  void runNodeAction(props.detail, eventName, buildContext());
  emit("trigger", { event: eventName, event });
}

/* ------------------------------ 生命周期 ------------------------------ */

onMounted(() => {
  if (renderMode.value === "time" || renderMode.value === "alarm") {
    clockTimer = setInterval(() => {
      now.value = new Date();
    }, 1000);
  }
  if (renderMode.value === "slide") {
    slideTimer = setInterval(() => {
      activeSlide.value++;
    }, 4000);
  }
});

onBeforeUnmount(() => {
  if (clockTimer) clearInterval(clockTimer);
  if (slideTimer) clearInterval(slideTimer);
  if (keyboardBlurTimer) clearTimeout(keyboardBlurTimer);
});

watch(
  () => renderMode.value,
  (mode) => {
    if (mode === "time" || mode === "alarm") {
      if (!clockTimer) {
        clockTimer = setInterval(() => {
          now.value = new Date();
        }, 1000);
      }
    } else if (clockTimer) {
      clearInterval(clockTimer);
      clockTimer = null;
    }
    if (mode === "slide") {
      if (!slideTimer) {
        slideTimer = setInterval(() => {
          activeSlide.value++;
        }, 4000);
      }
    } else if (slideTimer) {
      clearInterval(slideTimer);
      slideTimer = null;
    }
  }
);
</script>

<style src="@/styles/views/device/editor/shared/components/ISM2DNode.css"></style>

<style src="@/styles/views/device/editor/shared/components/ISM2DNode.style2.css" scoped></style>
