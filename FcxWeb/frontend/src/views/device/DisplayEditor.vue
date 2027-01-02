<template>
  <div class="de-root">
    <header class="de-topbar">
      <div class="de-topbar-left">
        <button class="de-btn de-back" type="button" title="返回应用列表" @click="goBack">返回</button>
        <div class="de-title-wrap">
          <span class="de-title">{{ modelName || "2D 组态应用" }}</span>
          <span class="de-divider-dot"></span>
          <span class="de-subtitle">{{ currentPage ? currentPage.name : "加载中..." }}</span>
          <span v-if="dirty" class="de-dirty-dot" title="有未保存的修改"></span>
        </div>
      </div>

      <div class="de-topbar-center">
        <div class="de-tool-group">
          <button class="de-btn de-btn-primary" type="button" :disabled="saving || !currentPage" @click="saveCurrentPage()">
            {{ saving ? "保存中..." : "保存" }}
          </button>
          <button class="de-btn" type="button" :disabled="!currentPage || saving" @click="previewApp">预览</button>
        </div>
        <div class="de-tool-group">
          <button class="de-btn" type="button" @click="triggerImport" title="导入加密场景文件">导入</button>
          <button class="de-btn" type="button" :disabled="!currentPage" @click="exportScene" title="导出加密场景文件">导出</button>
          <input ref="importFileInput" class="de-hidden-input" type="file" accept=".json,application/json,text/plain" @change="onImportFile" />
        </div>
        <div class="de-tool-group">
          <button class="de-btn" type="button" :disabled="!undoStack.length" @click="undo">撤销</button>
          <button class="de-btn" type="button" :disabled="!redoStack.length" @click="redo">重做</button>
        </div>
        <div class="de-tool-group">
          <button class="de-btn de-btn-icon" type="button" title="缩小" @click="zoomBy(-0.1)">-</button>
          <input class="de-zoom-input" type="number" :value="zoomPercent" min="10" max="300" @change="onZoomInput" />
          <span class="de-zoom-unit">%</span>
          <button class="de-btn de-btn-icon" type="button" title="放大" @click="zoomBy(0.1)">+</button>
          <button class="de-btn" type="button" @click="fitCanvas">适应</button>
        </div>
        <div class="de-tool-group">
          <button class="de-toggle-btn" :class="{ active: showGrid }" type="button" @click="showGrid = !showGrid">网格</button>
          <button class="de-toggle-btn" :class="{ active: snapEnabled }" type="button" @click="snapEnabled = !snapEnabled">吸附</button>
        </div>
      </div>

      <div class="de-topbar-right">
        <span class="de-save-status">{{ saveStatus }}</span>
      </div>
    </header>

    <div class="de-body">
      <aside class="de-left">
        <div class="de-panel-title">
          <span>组件库</span>
          <span class="de-panel-sub">{{ paletteCount }} 个组件</span>
        </div>
        <div class="de-search-box">
          <input v-model="paletteKeyword" class="de-input" type="text" placeholder="搜索组件名称..." />
          <button v-if="paletteKeyword" class="de-search-clear" type="button" @click="paletteKeyword = ''">×</button>
        </div>
        <div class="de-palette-scroll">
          <template v-if="!paletteKeyword.trim()">
            <div v-for="group in paletteGroups" :key="group.key" class="de-palette-group">
              <button class="de-group-header" type="button" @click="toggleGroup(group.key)">
                <span class="de-group-arrow" :class="{ collapsed: collapsedGroups[group.key] }"></span>
                <span class="de-group-name">{{ group.name }}</span>
                <span class="de-group-count">{{ group.items.length }}</span>
              </button>
              <div v-show="!collapsedGroups[group.key]" class="de-palette-grid">
                <button
                  v-for="item in group.items"
                  :key="item.shape"
                  class="de-palette-item"
                  type="button"
                  draggable="true"
                  :title="item.name"
                  @click="addWidget(item)"
                  @dragstart="onPaletteDragStart($event, item)"
                >
                  <span class="de-palette-thumb">
                    <Display2DCellView :cell="palettePreviewCells[item.shape]" />
                  </span>
                  <span class="de-palette-name">{{ item.name }}</span>
                </button>
              </div>
            </div>
          </template>
          <div v-else class="de-palette-grid de-palette-search-result">
            <button
              v-for="item in filteredPaletteItems"
              :key="item.shape"
              class="de-palette-item"
              type="button"
              draggable="true"
              :title="item.name"
              @click="addWidget(item)"
              @dragstart="onPaletteDragStart($event, item)"
            >
              <span class="de-palette-thumb">
                <Display2DCellView :cell="palettePreviewCells[item.shape]" />
              </span>
              <span class="de-palette-name">{{ item.name }}</span>
            </button>
            <div v-if="!filteredPaletteItems.length" class="de-empty-tip">未找到匹配的组件</div>
          </div>
        </div>
        <div class="de-left-footer">
          <button class="de-btn de-btn-block" type="button" @click="triggerImageUpload">上传图片 / 图库</button>
          <button class="de-btn de-btn-block" type="button" @click="addWebWidget">添加 Web 组件</button>
          <input ref="imageFileInput" class="de-hidden-input" type="file" accept="image/*" @change="onImageFileChange" />
        </div>
      </aside>

      <main class="de-center">
        <div ref="canvasScrollRef" class="de-canvas-scroll" @dragover.prevent @drop="onCanvasDrop" @mousedown.self="clearSelection" @wheel="onWheel">
          <div v-if="currentPage" class="de-canvas-wrapper" :style="canvasWrapperStyle">
            <div ref="stageRef" class="de-stage" :style="stageStyle" @mousedown.self="clearSelection" @dragover.prevent @drop="onCanvasDrop">
              <div v-if="showGrid" class="de-stage-grid"></div>
              <div
                v-for="cell in renderCells"
                :key="cell.id"
                class="de-cell"
                :class="{ selected: cell.id === selectedId, hidden: cell.visible === false }"
                :style="cellEditorStyle(cell)"
                @mousedown.stop="startMove($event, cell)"
                @click.stop="selectCell(cell.id)"
                @dblclick.stop="focusCell(cell)"
              >
                <Display2DCellView :cell="cell" />
                <template v-if="cell.id === selectedId">
                  <span
                    v-for="handle in resizeHandles"
                    :key="handle"
                    class="de-handle"
                    :class="'de-handle-' + handle"
                    @mousedown.stop.prevent="startResize($event, cell, handle)"
                  ></span>
                </template>
              </div>
              <div v-if="currentPage && !currentPage.cells.length" class="de-empty-canvas">
                <div class="de-empty-canvas-title">画布为空</div>
                <div class="de-empty-canvas-desc">从左侧组件库点击或拖拽组件到画布，开始设计你的组态画面</div>
              </div>
            </div>
          </div>
          <div v-if="loading" class="de-loading-mask">
            <span class="de-spinner"></span>
            <span>正在加载应用数据...</span>
          </div>
        </div>

        <footer class="de-pages-bar">
          <div class="de-pages-tabs">
            <div
              v-for="page in pages"
              :key="page.id"
              class="de-page-tab"
              :class="{ active: page.id === currentPageId }"
              @click="switchPage(page.id)"
            >
              <span v-if="page.isHome" class="de-page-home">首页</span>
              <span class="de-page-name">{{ page.name }}</span>
              <button
                v-if="page.id === currentPageId"
                class="de-page-edit"
                type="button"
                title="重命名页面"
                @click.stop="openRenamePage(page)"
              >
                改名
              </button>
            </div>
          </div>
          <div class="de-pages-actions">
            <button class="de-btn de-btn-small" type="button" @click="openAddPage">+ 新增页面</button>
            <button class="de-btn de-btn-small" type="button" :disabled="!currentPage" @click="copyCurrentPage">复制页面</button>
            <button class="de-btn de-btn-small" type="button" :disabled="!currentPage || currentPage.isHome" @click="setCurrentHome">设为首页</button>
            <button class="de-btn de-btn-small" type="button" :disabled="pageIndex <= 0" title="左移页面" @click="movePage(-1)">&lt;</button>
            <button class="de-btn de-btn-small" type="button" :disabled="pageIndex < 0 || pageIndex >= pages.length - 1" title="右移页面" @click="movePage(1)">&gt;</button>
            <button class="de-btn de-btn-small de-btn-danger" type="button" :disabled="pages.length <= 1 || !currentPage" @click="deleteCurrentPage">删除页面</button>
          </div>
        </footer>
      </main>

      <aside class="de-right">
        <div class="de-right-tabs">
          <button class="de-right-tab" :class="{ active: rightTab === 'page' || !selectedCell }" type="button" @click="rightTab = 'page'">
            页面属性
          </button>
          <button class="de-right-tab" :class="{ active: rightTab === 'component' && !!selectedCell }" type="button" :disabled="!selectedCell" @click="rightTab = 'component'">
            组件属性
          </button>
        </div>

        <div class="de-right-scroll">
          <template v-if="currentPage && (rightTab === 'page' || !selectedCell)">
            <div class="de-section">
              <div class="de-section-title">页面设置</div>
              <div class="de-field">
                <label>页面名称</label>
                <input v-model="currentPage.name" class="de-input" type="text" @input="markDirty" />
              </div>
              <div class="de-field-row">
                <div class="de-field">
                  <label>页面背景色</label>
                  <div class="de-color-row">
                    <input v-model="currentPage.layer.backColor" class="de-color-input" type="color" @input="markDirty" />
                    <input v-model="currentPage.layer.backColor" class="de-input" type="text" @input="markDirty" />
                  </div>
                </div>
              </div>
              <div class="de-field">
                <label>页面背景图 URL</label>
                <input v-model="currentPage.layer.backImage" class="de-input" type="text" placeholder="https://... 或 /upload/..." @input="markDirty" />
              </div>
              <div class="de-field-grid-2">
                <div class="de-field">
                  <label>页面宽度</label>
                  <input v-model.number="currentPage.layer.width" class="de-input" type="number" min="64" step="1" @change="normalizePageLayer" />
                </div>
                <div class="de-field">
                  <label>页面高度</label>
                  <input v-model.number="currentPage.layer.height" class="de-input" type="number" min="64" step="1" @change="normalizePageLayer" />
                </div>
              </div>
              <label class="de-check-row">
                <input v-model="currentPage.layer.autoFit" type="checkbox" @change="markDirty" />
                <span>自动适应屏幕</span>
              </label>
              <label class="de-check-row">
                <input v-model="showGrid" type="checkbox" />
                <span>显示网格</span>
              </label>
              <label class="de-check-row">
                <input v-model="snapEnabled" type="checkbox" />
                <span>移动/缩放吸附网格</span>
              </label>
              <div class="de-field">
                <label>页面状态</label>
                <div class="de-info-box">
                  <span>组件数量：{{ currentPage.cells.length }}</span>
                  <span>当前缩放：{{ zoomPercent }}%</span>
                  <span>页面 ID：{{ currentPage.id }}</span>
                </div>
              </div>
            </div>
            <div class="de-section">
              <div class="de-section-title">快捷操作</div>
              <div class="de-quick-actions">
                <button class="de-btn" type="button" @click="addTextQuick">添加标题</button>
                <button class="de-btn" type="button" @click="addValueQuick">添加数值卡片</button>
                <button class="de-btn" type="button" @click="addChartQuick">添加折线图</button>
                <button class="de-btn" type="button" @click="addPumpQuick">添加水泵</button>
              </div>
            </div>
          </template>

          <template v-else-if="selectedCell">
            <div class="de-section">
              <div class="de-section-title">
                <span>组件属性</span>
                <span class="de-shape-badge">{{ selectedCell.shape || selectedCell.type }}</span>
              </div>
              <div class="de-field">
                <label>组件名称</label>
                <input v-model="selectedCell.name" class="de-input" type="text" @input="markDirty" />
              </div>
              <div class="de-field">
                <label>显示文本</label>
                <textarea v-model="selectedCell.text" class="de-textarea" rows="2" @input="markDirty"></textarea>
              </div>
            </div>

            <div class="de-section">
              <div class="de-section-title">布局与位置</div>
              <div class="de-field-grid-2">
                <div class="de-field">
                  <label>X 坐标</label>
                  <input v-model.number="selectedCell.x" class="de-input" type="number" @change="normalizeSelectedCell" />
                </div>
                <div class="de-field">
                  <label>Y 坐标</label>
                  <input v-model.number="selectedCell.y" class="de-input" type="number" @change="normalizeSelectedCell" />
                </div>
                <div class="de-field">
                  <label>宽度</label>
                  <input v-model.number="selectedCell.width" class="de-input" type="number" min="8" @change="normalizeSelectedCell" />
                </div>
                <div class="de-field">
                  <label>高度</label>
                  <input v-model.number="selectedCell.height" class="de-input" type="number" min="8" @change="normalizeSelectedCell" />
                </div>
                <div class="de-field">
                  <label>旋转角度</label>
                  <input v-model.number="selectedCell.rotation" class="de-input" type="number" step="1" @change="normalizeSelectedCell" />
                </div>
                <div class="de-field">
                  <label>不透明度</label>
                  <input v-model.number="selectedCell.opacity" class="de-input" type="number" min="0.05" max="1" step="0.05" @change="normalizeSelectedCell" />
                </div>
              </div>
              <div class="de-align-row">
                <button class="de-btn de-btn-small" type="button" @click="alignSelected('left')">左对齐</button>
                <button class="de-btn de-btn-small" type="button" @click="alignSelected('hcenter')">水平居中</button>
                <button class="de-btn de-btn-small" type="button" @click="alignSelected('right')">右对齐</button>
                <button class="de-btn de-btn-small" type="button" @click="alignSelected('top')">顶对齐</button>
                <button class="de-btn de-btn-small" type="button" @click="alignSelected('vcenter')">垂直居中</button>
                <button class="de-btn de-btn-small" type="button" @click="alignSelected('bottom')">底对齐</button>
              </div>
            </div>

            <div class="de-section">
              <div class="de-section-title">样式</div>
              <div class="de-field">
                <label>文字颜色</label>
                <div class="de-color-row">
                  <input v-model="selectedCell.color" class="de-color-input" type="color" @input="markDirty" />
                  <input v-model="selectedCell.color" class="de-input" type="text" @input="markDirty" />
                </div>
              </div>
              <div class="de-field">
                <label>背景颜色</label>
                <div class="de-color-row">
                  <input v-model="selectedCell.bgColor" class="de-color-input" type="color" @input="markDirty" />
                  <input v-model="selectedCell.bgColor" class="de-input" type="text" placeholder="transparent" @input="markDirty" />
                  <button class="de-btn de-btn-small" type="button" @click="selectedCell.bgColor = 'transparent'; markDirty()">透明</button>
                </div>
              </div>
              <div class="de-field-grid-2">
                <div class="de-field">
                  <label>字号 (px)</label>
                  <input v-model.number="selectedCell.fontSize" class="de-input" type="number" min="8" max="200" @change="normalizeSelectedCell" />
                </div>
                <div class="de-field">
                  <label>圆角 (px)</label>
                  <input v-model.number="selectedCell.borderRadius" class="de-input" type="number" min="0" @change="normalizeSelectedCell" />
                </div>
              </div>
              <div class="de-field">
                <label>边框颜色</label>
                <div class="de-color-row">
                  <input v-model="selectedCell.borderColor" class="de-color-input" type="color" @input="markDirty" />
                  <input v-model="selectedCell.borderColor" class="de-input" type="text" @input="markDirty" />
                </div>
              </div>
              <div class="de-field-grid-2">
                <div class="de-field">
                  <label>边框宽度 (px)</label>
                  <input v-model.number="selectedCell.borderWidth" class="de-input" type="number" min="0" max="30" @change="normalizeSelectedCell" />
                </div>
                <div class="de-field">
                  <label>小数位数</label>
                  <input v-model.number="selectedCell.decimals" class="de-input" type="number" min="0" max="6" @change="normalizeSelectedCell" />
                </div>
              </div>
              <div class="de-field">
                <label>图片地址</label>
                <input v-model="selectedCell.imageUrl" class="de-input" type="text" placeholder="图片 URL 或上传的 dataURL" @input="markDirty" />
              </div>
            </div>

            <div class="de-section">
              <div class="de-section-title">数据绑定</div>
              <div class="de-field">
                <label>变量标识</label>
                <input v-model="selectedCell.dataBinding" class="de-input" type="text" placeholder="例如 device.temperature" @input="markDirty" />
              </div>
              <div class="de-field">
                <label>单位</label>
                <input v-model="selectedCell.unit" class="de-input" type="text" placeholder="例如 ℃ / MPa / %" @input="markDirty" />
              </div>
              <label class="de-check-row">
                <input v-model="selectedCell.visible" type="checkbox" @change="markDirty" />
                <span>在运行画面中显示该组件</span>
              </label>
            </div>

            <div class="de-section">
              <div class="de-section-title">层级与操作</div>
              <div class="de-quick-actions">
                <button class="de-btn" type="button" @click="bringFront">置顶</button>
                <button class="de-btn" type="button" @click="sendBack">置底</button>
                <button class="de-btn" type="button" @click="duplicateSelected">复制组件</button>
                <button class="de-btn de-btn-danger" type="button" @click="deleteSelected">删除组件</button>
              </div>
            </div>
          </template>
        </div>
      </aside>
    </div>

    <div v-if="pageDialog.visible" class="de-modal-mask" @click.self="closePageDialog">
      <div class="de-modal">
        <div class="de-modal-title">{{ pageDialog.mode === "add" ? "新增页面" : "重命名页面" }}</div>
        <input
          ref="pageDialogInput"
          v-model="pageDialog.name"
          class="de-input de-modal-input"
          type="text"
          maxlength="40"
          placeholder="请输入页面名称"
          @keyup.enter="confirmPageDialog"
          @keyup.esc="closePageDialog"
        />
        <div class="de-modal-actions">
          <button class="de-btn" type="button" @click="closePageDialog">取消</button>
          <button class="de-btn de-btn-primary" type="button" @click="confirmPageDialog">确定</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { message, confirm } from "@/utils/feedback";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import { encryptSm, decryptSm } from "@/utils/modules/Sm4Crypto";
import Display2DCellView from "./Display2DCellView.vue";
import {
  cellOuterStyle,
  deepClone,
  default2DLayer,
  extractPageList,
  makeId,
  normalize2DCell,
  normalize2DPage,
  type Display2DCell,
  type Display2DLayer,
  type Display2DPage
} from "./displayScene";

defineOptions({ name: "DisplayEditor" });

interface PaletteItem {
  shape: string;
  name: string;
  width: number;
  height: number;
  text?: string;
  fontSize?: number;
  color?: string;
  bgColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
}

interface PaletteGroup {
  key: string;
  name: string;
  items: PaletteItem[];
}

interface Snapshot2D {
  layer: Display2DLayer;
  cells: Display2DCell[];
}

interface DragState2D {
  mode: "move" | "resize";
  dir: string;
  startClientX: number;
  startClientY: number;
  origX: number;
  origY: number;
  origW: number;
  origH: number;
  cellId: string;
  snapshot: Snapshot2D;
  moved: boolean;
}

const route = useRoute();
const router = useRouter();
const uid = computed(() => String(route.params.uid || ""));
const GRID_SIZE = 8;

const paletteGroups: PaletteGroup[] = [
  {
    key: "basic",
    name: "基本组件",
    items: [
      { shape: "text", name: "文本", width: 160, height: 40, text: "文本标签", fontSize: 16, color: "#d9f4ff", bgColor: "transparent", borderWidth: 0 },
      { shape: "value", name: "数值", width: 170, height: 54, text: "--", fontSize: 26, color: "#36cfc9", bgColor: "transparent", borderWidth: 0 },
      { shape: "button", name: "按钮", width: 130, height: 42, text: "按钮", fontSize: 15, color: "#ffffff", bgColor: "#1677ff", borderColor: "#1677ff", borderWidth: 1, borderRadius: 6 },
      { shape: "input", name: "输入框", width: 190, height: 38, text: "请输入", fontSize: 14, color: "#9fb8c9", bgColor: "#0b1b2b", borderColor: "#2f6d92", borderWidth: 1, borderRadius: 4 },
      { shape: "lamp", name: "指示灯", width: 86, height: 82, text: "运行", fontSize: 13, color: "#d9f4ff", bgColor: "transparent", borderWidth: 0 },
      { shape: "switch", name: "开关", width: 90, height: 68, text: "开关", fontSize: 13, color: "#d9f4ff", bgColor: "transparent", borderWidth: 0 },
      { shape: "progress", name: "进度条", width: 180, height: 56, text: "65%", fontSize: 13, color: "#d9f4ff", bgColor: "#0d2238", borderColor: "#2f6d92", borderWidth: 1, borderRadius: 8 },
      { shape: "image", name: "图片", width: 320, height: 200, text: "图片", fontSize: 14, color: "#d9f4ff", bgColor: "#0b1b2b", borderColor: "#1f4b6e", borderWidth: 1, borderRadius: 4 }
    ]
  },
  {
    key: "shape",
    name: "图形",
    items: [
      { shape: "rect", name: "矩形", width: 140, height: 100, text: "", bgColor: "#1677ff", borderColor: "#69c0ff", borderWidth: 1, borderRadius: 4 },
      { shape: "circle", name: "圆形", width: 100, height: 100, text: "", bgColor: "#36cfc9", borderColor: "#b5f5ec", borderWidth: 1 },
      { shape: "ellipse", name: "椭圆", width: 140, height: 80, text: "", bgColor: "#13c2c2", borderColor: "#87e8de", borderWidth: 1 },
      { shape: "triangle", name: "三角形", width: 100, height: 100, text: "", bgColor: "#faad14", borderWidth: 0 },
      { shape: "diamond", name: "菱形", width: 100, height: 100, text: "", bgColor: "#9254de", borderWidth: 0 },
      { shape: "arrow", name: "箭头", width: 160, height: 48, text: "", color: "#69c0ff", bgColor: "transparent", borderWidth: 0 }
    ]
  },
  {
    key: "chart",
    name: "图表",
    items: [
      { shape: "lineChart", name: "折线图", width: 360, height: 220, text: "折线图", fontSize: 14, color: "#36cfc9", bgColor: "#0d2238", borderColor: "#1f4b6e", borderWidth: 1, borderRadius: 6 },
      { shape: "historyCurve", name: "历史曲线", width: 360, height: 220, text: "历史曲线", fontSize: 14, color: "#36cfc9", bgColor: "#0d2238", borderColor: "#1f4b6e", borderWidth: 1, borderRadius: 6 },
      { shape: "barChart", name: "柱状图", width: 320, height: 220, text: "柱状图", fontSize: 14, color: "#d9f4ff", bgColor: "#0d2238", borderColor: "#1f4b6e", borderWidth: 1, borderRadius: 6 },
      { shape: "pieChart", name: "饼图", width: 260, height: 220, text: "饼图", fontSize: 14, color: "#d9f4ff", bgColor: "#0d2238", borderColor: "#1f4b6e", borderWidth: 1, borderRadius: 6 },
      { shape: "gaugeChart", name: "仪表盘", width: 240, height: 190, text: "38.6℃", fontSize: 14, color: "#36cfc9", bgColor: "#0d2238", borderColor: "#1f4b6e", borderWidth: 1, borderRadius: 6 },
      { shape: "scatterChart", name: "散点图", width: 320, height: 220, text: "散点图", fontSize: 14, color: "#1677ff", bgColor: "#0d2238", borderColor: "#1f4b6e", borderWidth: 1, borderRadius: 6 },
      { shape: "relationChart", name: "关系图", width: 320, height: 220, text: "关系图", fontSize: 14, color: "#36cfc9", bgColor: "#0d2238", borderColor: "#1f4b6e", borderWidth: 1, borderRadius: 6 }
    ]
  },
  {
    key: "industrial",
    name: "工业设备",
    items: [
      { shape: "motor", name: "电机", width: 100, height: 100, text: "电机", color: "#9fe8ff", bgColor: "transparent", borderWidth: 0 },
      { shape: "pump", name: "水泵", width: 100, height: 100, text: "水泵", color: "#9fe8ff", bgColor: "transparent", borderWidth: 0 },
      { shape: "fan", name: "风机", width: 100, height: 100, text: "风机", color: "#9fe8ff", bgColor: "transparent", borderWidth: 0 },
      { shape: "valve", name: "阀门", width: 100, height: 100, text: "阀门", color: "#9fe8ff", bgColor: "transparent", borderWidth: 0 },
      { shape: "pipe", name: "管道", width: 160, height: 70, text: "管道", color: "#9fe8ff", bgColor: "transparent", borderWidth: 0 },
      { shape: "tank", name: "储罐", width: 100, height: 120, text: "储罐", color: "#9fe8ff", bgColor: "transparent", borderWidth: 0 },
      { shape: "mixer", name: "搅拌机", width: 100, height: 120, text: "搅拌机", color: "#9fe8ff", bgColor: "transparent", borderWidth: 0 },
      { shape: "hvac", name: "暖通", width: 100, height: 100, text: "暖通", color: "#9fe8ff", bgColor: "transparent", borderWidth: 0 },
      { shape: "electric", name: "电力", width: 90, height: 90, text: "电力", color: "#ffd666", bgColor: "transparent", borderWidth: 0 },
      { shape: "boiler", name: "锅炉", width: 120, height: 120, text: "锅炉", color: "#9fe8ff", bgColor: "transparent", borderWidth: 0 },
      { shape: "coolingTower", name: "冷却塔", width: 100, height: 120, text: "冷却塔", color: "#9fe8ff", bgColor: "transparent", borderWidth: 0 },
      { shape: "compressor", name: "压缩机", width: 110, height: 100, text: "压缩机", color: "#9fe8ff", bgColor: "transparent", borderWidth: 0 }
    ]
  },
  {
    key: "other",
    name: "视频 / 地图 / Web",
    items: [
      { shape: "video", name: "视频", width: 320, height: 200, text: "视频", fontSize: 14, color: "#9fe8ff", bgColor: "#050c14", borderColor: "#1f4b6e", borderWidth: 1, borderRadius: 4 },
      { shape: "map", name: "地图", width: 360, height: 240, text: "地图", fontSize: 13, color: "#d9f4ff", bgColor: "#0a1a2b", borderColor: "#1f4b6e", borderWidth: 1, borderRadius: 4 },
      { shape: "web", name: "Web 组件", width: 360, height: 220, text: "Web 组件", fontSize: 14, color: "#9fe8ff", bgColor: "#0d2238", borderColor: "#1f4b6e", borderWidth: 1, borderRadius: 4 }
    ]
  }
];

const resizeHandles = ["nw", "n", "ne", "e", "se", "s", "sw", "w"] as const;

const loading = ref(false);
const saving = ref(false);
const dirty = ref(false);
const saveStatus = ref("");
const modelName = ref("");
const pages = ref<Display2DPage[]>([]);
const currentPageId = ref("");
const selectedId = ref("");
const rightTab = ref<"page" | "component">("page");
const zoom = ref(0.75);
const showGrid = ref(true);
const snapEnabled = ref(true);
const paletteKeyword = ref("");
const collapsedGroups = reactive<Record<string, boolean>>({});
const undoStack = ref<Snapshot2D[]>([]);
const redoStack = ref<Snapshot2D[]>([]);
const canvasScrollRef = ref<HTMLElement | null>(null);
const stageRef = ref<HTMLElement | null>(null);
const importFileInput = ref<HTMLInputElement | null>(null);
const imageFileInput = ref<HTMLInputElement | null>(null);
const pageDialogInput = ref<HTMLInputElement | null>(null);
const pageDialog = reactive({
  visible: false,
  mode: "add" as "add" | "rename",
  pageId: "",
  name: ""
});

let dragState: DragState2D | null = null;
let dragPaletteItem: PaletteItem | null = null;
let dragSnapshotPushed = false;

const currentPage = computed<Display2DPage | null>(() => pages.value.find((page) => page.id === currentPageId.value) || null);
const selectedCell = computed<Display2DCell | null>(() => {
  const page = currentPage.value;
  if (!page || !selectedId.value) return null;
  return page.cells.find((cell) => cell.id === selectedId.value) || null;
});
const pageIndex = computed(() => pages.value.findIndex((page) => page.id === currentPageId.value));
const renderCells = computed(() => {
  const page = currentPage.value;
  if (!page) return [];
  return [...page.cells].sort((a, b) => Number(a.zIndex ?? 0) - Number(b.zIndex ?? 0));
});
const zoomPercent = computed(() => Math.round(zoom.value * 100));
const paletteCount = computed(() => paletteGroups.reduce((total, group) => total + group.items.length, 0));
const filteredPaletteItems = computed(() => {
  const keyword = paletteKeyword.value.trim().toLowerCase();
  if (!keyword) return [];
  return paletteGroups
    .flatMap((group) => group.items.map((item) => ({ ...item, groupName: group.name })))
    .filter((item) => `${item.name} ${item.shape} ${item.groupName}`.toLowerCase().includes(keyword));
});
const palettePreviewCells = computed<Record<string, Display2DCell>>(() => {
  const map: Record<string, Display2DCell> = {};
  for (const group of paletteGroups) {
    for (const item of group.items) {
      map[item.shape] = normalize2DCell(
        {
          id: `preview_${item.shape}`,
          shape: item.shape,
          name: item.name,
          text: item.text || "",
          width: 46,
          height: 34,
          fontSize: 10,
          color: item.color || "#d9f4ff",
          bgColor: item.bgColor || "transparent",
          borderColor: item.borderColor || "transparent",
          borderWidth: item.borderWidth ?? 0,
          borderRadius: item.borderRadius ?? 0
        },
        0
      );
    }
  }
  return map;
});
const canvasWrapperStyle = computed(() => {
  const page = currentPage.value;
  if (!page) return {};
  return {
    width: `${Math.round(page.layer.width * zoom.value)}px`,
    height: `${Math.round(page.layer.height * zoom.value)}px`
  };
});
const stageStyle = computed(() => {
  const page = currentPage.value;
  if (!page) return {};
  const style: Record<string, string | number> = {
    width: `${page.layer.width}px`,
    height: `${page.layer.height}px`,
    backgroundColor: page.layer.backColor || "#061321",
    transform: `scale(${zoom.value})`,
    transformOrigin: "top left"
  };
  if (page.layer.backImage) {
    style.backgroundImage = `url(${page.layer.backImage})`;
    style.backgroundSize = "100% 100%";
    style.backgroundRepeat = "no-repeat";
  }
  return style;
});

function markDirty() {
  dirty.value = true;
  saveStatus.value = "未保存";
}

function toggleGroup(key: string) {
  collapsedGroups[key] = !collapsedGroups[key];
}

function captureSnapshot(): Snapshot2D {
  const page = currentPage.value;
  if (!page) return { layer: default2DLayer(), cells: [] };
  return {
    layer: deepClone(page.layer),
    cells: deepClone(page.cells)
  };
}

function recordSnapshot(snapshot: Snapshot2D) {
  undoStack.value.push(snapshot);
  if (undoStack.value.length > 60) undoStack.value.shift();
  redoStack.value = [];
}

function pushHistory() {
  recordSnapshot(captureSnapshot());
}

function restoreSnapshot(snapshot: Snapshot2D) {
  const page = currentPage.value;
  if (!page) return;
  page.layer = deepClone(snapshot.layer);
  page.cells = deepClone(snapshot.cells).map((cell, index) => normalize2DCell(cell, index));
  if (selectedId.value && !page.cells.some((cell) => cell.id === selectedId.value)) {
    selectedId.value = "";
    rightTab.value = "page";
  }
  markDirty();
}

function undo() {
  const page = currentPage.value;
  if (!page || !undoStack.value.length) return;
  redoStack.value.push(captureSnapshot());
  const snapshot = undoStack.value.pop() as Snapshot2D;
  restoreSnapshot(snapshot);
}

function redo() {
  const page = currentPage.value;
  if (!page || !redoStack.value.length) return;
  undoStack.value.push(captureSnapshot());
  const snapshot = redoStack.value.pop() as Snapshot2D;
  restoreSnapshot(snapshot);
}

function resetHistory() {
  undoStack.value = [];
  redoStack.value = [];
}

function snapValue(value: number) {
  return snapEnabled.value ? Math.round(value / GRID_SIZE) * GRID_SIZE : Math.round(value);
}

function clamp(value: number, min: number, max: number) {
  if (max < min) return min;
  return Math.min(max, Math.max(min, value));
}

function selectCell(cellId: string) {
  selectedId.value = cellId;
  rightTab.value = "component";
}

function clearSelection() {
  selectedId.value = "";
  rightTab.value = "page";
}

function focusCell(cell: Display2DCell) {
  selectCell(cell.id);
  rightTab.value = "component";
}

function cellEditorStyle(cell: Display2DCell) {
  const style = cellOuterStyle(cell);
  if (cell.visible === false) style.opacity = 0.28;
  return style;
}

function uniqueCellName(baseName: string): string {
  const page = currentPage.value;
  if (!page) return baseName;
  let count = 0;
  for (const cell of page.cells) {
    if (cell.name && cell.name.startsWith(baseName)) count += 1;
  }
  return count ? `${baseName} ${count + 1}` : baseName;
}

function createCellFromPalette(item: PaletteItem, x: number, y: number): Display2DCell | null {
  const page = currentPage.value;
  if (!page) return null;
  const canvasWidth = page.layer.width;
  const canvasHeight = page.layer.height;
  const width = Math.min(item.width, canvasWidth);
  const height = Math.min(item.height, canvasHeight);
  const snappedX = snapValue(x);
  const snappedY = snapValue(y);
  return normalize2DCell(
    {
      ...item,
      id: makeId("cell"),
      shape: item.shape,
      type: item.shape,
      name: uniqueCellName(item.name),
      text: item.text ?? item.name,
      x: clamp(snappedX, 0, Math.max(0, canvasWidth - width)),
      y: clamp(snappedY, 0, Math.max(0, canvasHeight - height)),
      width,
      height,
      zIndex: page.cells.length
    },
    page.cells.length
  );
}

function appendWidget(item: PaletteItem, x: number, y: number) {
  const page = currentPage.value;
  if (!page) return;
  pushHistory();
  const cell = createCellFromPalette(item, x, y);
  if (!cell) return;
  page.cells.push(cell);
  page.cells.forEach((entry, index) => {
    entry.zIndex = index;
  });
  selectCell(cell.id);
  markDirty();
}

function addWidget(item: PaletteItem) {
  const page = currentPage.value;
  if (!page) return;
  const offset = page.cells.length % 8;
  appendWidget(item, 80 + offset * 28, 80 + offset * 24);
}

function onPaletteDragStart(event: DragEvent, item: PaletteItem) {
  dragPaletteItem = item;
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = "copy";
    event.dataTransfer.setData("text/plain", item.shape);
  }
}

function onCanvasDrop(event: DragEvent) {
  event.preventDefault();
  const stage = stageRef.value;
  const page = currentPage.value;
  if (!stage || !page) return;
  let item = dragPaletteItem;
  if (!item) {
    const shape = event.dataTransfer?.getData("text/plain") || "";
    item = paletteGroups.flatMap((group) => group.items).find((entry) => entry.shape === shape) || null;
  }
  if (!item) return;
  const rect = stage.getBoundingClientRect();
  const x = (event.clientX - rect.left) / zoom.value - item.width / 2;
  const y = (event.clientY - rect.top) / zoom.value - item.height / 2;
  appendWidget(item, x, y);
  dragPaletteItem = null;
}

function onDragMove(event: MouseEvent) {
  const state = dragState;
  const page = currentPage.value;
  if (!state || !page) return;
  const cell = page.cells.find((entry) => entry.id === state.cellId);
  if (!cell) return;
  const dx = (event.clientX - state.startClientX) / zoom.value;
  const dy = (event.clientY - state.startClientY) / zoom.value;
  if (!state.moved && (Math.abs(dx) >= 0.5 || Math.abs(dy) >= 0.5)) {
    if (!dragSnapshotPushed) {
      recordSnapshot(state.snapshot);
      dragSnapshotPushed = true;
    }
    state.moved = true;
  }
  if (!state.moved) return;
  const canvasWidth = page.layer.width;
  const canvasHeight = page.layer.height;
  if (state.mode === "move") {
    const nextX = snapEnabled.value ? Math.round((state.origX + dx) / GRID_SIZE) * GRID_SIZE : Math.round(state.origX + dx);
    const nextY = snapEnabled.value ? Math.round((state.origY + dy) / GRID_SIZE) * GRID_SIZE : Math.round(state.origY + dy);
    cell.x = clamp(nextX, 0, Math.max(0, canvasWidth - cell.width));
    cell.y = clamp(nextY, 0, Math.max(0, canvasHeight - cell.height));
  } else {
    const dir = state.dir;
    let x = state.origX;
    let y = state.origY;
    let width = state.origW;
    let height = state.origH;
    if (dir.includes("e")) width = state.origW + dx;
    if (dir.includes("s")) height = state.origH + dy;
    if (dir.includes("w")) {
      width = state.origW - dx;
      x = state.origX + dx;
    }
    if (dir.includes("n")) {
      height = state.origH - dy;
      y = state.origY + dy;
    }
    const roundedWidth = snapEnabled.value ? Math.round(width / GRID_SIZE) * GRID_SIZE : Math.round(width);
    const roundedHeight = snapEnabled.value ? Math.round(height / GRID_SIZE) * GRID_SIZE : Math.round(height);
    width = Math.max(16, roundedWidth);
    height = Math.max(16, roundedHeight);
    if (dir.includes("w")) {
      x = clamp(state.origX + state.origW - width, 0, canvasWidth - 16);
      width = Math.min(width, state.origX + state.origW);
    } else {
      width = Math.min(width, canvasWidth - x);
    }
    if (dir.includes("n")) {
      y = clamp(state.origY + state.origH - height, 0, canvasHeight - 16);
      height = Math.min(height, state.origY + state.origH);
    } else {
      height = Math.min(height, canvasHeight - y);
    }
    if (snapEnabled.value) {
      x = Math.round(x / GRID_SIZE) * GRID_SIZE;
      y = Math.round(y / GRID_SIZE) * GRID_SIZE;
    }
    cell.x = clamp(Math.round(x), 0, Math.max(0, canvasWidth - 16));
    cell.y = clamp(Math.round(y), 0, Math.max(0, canvasHeight - 16));
    cell.width = Math.max(16, Math.round(width));
    cell.height = Math.max(16, Math.round(height));
  }
  markDirty();
}

function stopDragListeners() {
  window.removeEventListener("mousemove", onDragMove);
  window.removeEventListener("mouseup", onDragEnd);
}

function onDragEnd() {
  stopDragListeners();
  dragState = null;
  dragSnapshotPushed = false;
}

function startMove(event: MouseEvent, cell: Display2DCell) {
  if (event.button !== 0) return;
  selectCell(cell.id);
  dragState = {
    mode: "move",
    dir: "",
    startClientX: event.clientX,
    startClientY: event.clientY,
    origX: cell.x,
    origY: cell.y,
    origW: cell.width,
    origH: cell.height,
    cellId: cell.id,
    snapshot: captureSnapshot(),
    moved: false
  };
  dragSnapshotPushed = false;
  stopDragListeners();
  window.addEventListener("mousemove", onDragMove);
  window.addEventListener("mouseup", onDragEnd);
}

function startResize(event: MouseEvent, cell: Display2DCell, dir: string) {
  if (event.button !== 0) return;
  selectCell(cell.id);
  dragState = {
    mode: "resize",
    dir,
    startClientX: event.clientX,
    startClientY: event.clientY,
    origX: cell.x,
    origY: cell.y,
    origW: cell.width,
    origH: cell.height,
    cellId: cell.id,
    snapshot: captureSnapshot(),
    moved: false
  };
  dragSnapshotPushed = false;
  stopDragListeners();
  window.addEventListener("mousemove", onDragMove);
  window.addEventListener("mouseup", onDragEnd);
}

function normalizeSelectedCell() {
  const cell = selectedCell.value;
  const page = currentPage.value;
  if (!cell || !page) return;
  cell.width = Math.max(8, Math.min(page.layer.width, Number(cell.width) || 8));
  cell.height = Math.max(8, Math.min(page.layer.height, Number(cell.height) || 8));
  cell.x = clamp(Number(cell.x) || 0, 0, Math.max(0, page.layer.width - cell.width));
  cell.y = clamp(Number(cell.y) || 0, 0, Math.max(0, page.layer.height - cell.height));
  cell.fontSize = Math.max(8, Number(cell.fontSize) || 12);
  cell.borderRadius = Math.max(0, Number(cell.borderRadius) || 0);
  cell.borderWidth = clamp(Number(cell.borderWidth) || 0, 0, 30);
  cell.rotation = Number(cell.rotation) || 0;
  cell.opacity = clamp(Number(cell.opacity) || 1, 0.05, 1);
  cell.decimals = clamp(Math.round(Number(cell.decimals) || 0), 0, 6);
  markDirty();
}

function normalizePageLayer() {
  const page = currentPage.value;
  if (!page) return;
  page.layer.width = Math.max(64, Math.round(Number(page.layer.width) || 1920));
  page.layer.height = Math.max(64, Math.round(Number(page.layer.height) || 1080));
  for (const cell of page.cells) {
    cell.width = Math.min(cell.width, page.layer.width);
    cell.height = Math.min(cell.height, page.layer.height);
    cell.x = clamp(cell.x, 0, Math.max(0, page.layer.width - cell.width));
    cell.y = clamp(cell.y, 0, Math.max(0, page.layer.height - cell.height));
  }
  markDirty();
  nextTick(fitCanvas);
}

function deleteSelected() {
  const page = currentPage.value;
  const cell = selectedCell.value;
  if (!page || !cell) return;
  pushHistory();
  page.cells = page.cells.filter((entry) => entry.id !== cell.id);
  page.cells.forEach((entry, index) => {
    entry.zIndex = index;
  });
  selectedId.value = "";
  rightTab.value = "page";
  markDirty();
}

function duplicateSelected() {
  const page = currentPage.value;
  const cell = selectedCell.value;
  if (!page || !cell) return;
  pushHistory();
  const copy = deepClone(cell);
  copy.id = makeId("cell");
  copy.name = `${cell.name || cell.shape} 副本`;
  copy.x = clamp(cell.x + 24, 0, Math.max(0, page.layer.width - cell.width));
  copy.y = clamp(cell.y + 24, 0, Math.max(0, page.layer.height - cell.height));
  copy.zIndex = page.cells.length;
  page.cells.push(copy);
  selectCell(copy.id);
  markDirty();
}

function bringFront() {
  const page = currentPage.value;
  const cell = selectedCell.value;
  if (!page || !cell) return;
  pushHistory();
  page.cells = page.cells.filter((entry) => entry.id !== cell.id).concat([cell]);
  page.cells.forEach((entry, index) => {
    entry.zIndex = index;
  });
  markDirty();
}

function sendBack() {
  const page = currentPage.value;
  const cell = selectedCell.value;
  if (!page || !cell) return;
  pushHistory();
  page.cells = [cell].concat(page.cells.filter((entry) => entry.id !== cell.id));
  page.cells.forEach((entry, index) => {
    entry.zIndex = index;
  });
  markDirty();
}

function alignSelected(mode: "left" | "hcenter" | "right" | "top" | "vcenter" | "bottom") {
  const page = currentPage.value;
  const cell = selectedCell.value;
  if (!page || !cell) return;
  pushHistory();
  if (mode === "left") cell.x = 0;
  if (mode === "hcenter") cell.x = Math.round((page.layer.width - cell.width) / 2);
  if (mode === "right") cell.x = Math.max(0, page.layer.width - cell.width);
  if (mode === "top") cell.y = 0;
  if (mode === "vcenter") cell.y = Math.round((page.layer.height - cell.height) / 2);
  if (mode === "bottom") cell.y = Math.max(0, page.layer.height - cell.height);
  markDirty();
}

function addTextQuick() {
  const item = paletteGroups[0].items.find((entry) => entry.shape === "text");
  if (item) addWidget(item);
}

function addValueQuick() {
  const item = paletteGroups[0].items.find((entry) => entry.shape === "value");
  if (item) addWidget(item);
}

function addChartQuick() {
  const item = paletteGroups[2].items.find((entry) => entry.shape === "lineChart");
  if (item) addWidget(item);
}

function addPumpQuick() {
  const item = paletteGroups[3].items.find((entry) => entry.shape === "pump");
  if (item) addWidget(item);
}

function addWebWidget() {
  const item = paletteGroups[4].items.find((entry) => entry.shape === "web");
  if (item) addWidget({ ...item, text: "https://example.com", name: "Web 组件" });
}

function triggerImageUpload() {
  imageFileInput.value?.click();
}

function onImageFileChange(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files && input.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    message.warning("请选择图片文件");
    input.value = "";
    return;
  }
  if (file.size > 4 * 1024 * 1024) {
    message.warning("图片大小不能超过 4MB");
    input.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const page = currentPage.value;
    if (!page) return;
    const imageItem: PaletteItem = {
      shape: "image",
      name: file.name.replace(/\.[^.]+$/, "") || "图片",
      width: 320,
      height: 200,
      text: file.name,
      bgColor: "#0b1b2b",
      borderColor: "#1f4b6e",
      borderWidth: 1,
      borderRadius: 4
    };
    pushHistory();
    const cell = createCellFromPalette(imageItem, 120, 100);
    if (!cell) return;
    cell.imageUrl = String(reader.result || "");
    page.cells.push(cell);
    page.cells.forEach((entry, index) => {
      entry.zIndex = index;
    });
    selectCell(cell.id);
    markDirty();
  };
  reader.readAsDataURL(file);
  input.value = "";
}

function setZoom(value: number) {
  zoom.value = clamp(Number.isFinite(value) ? value : 0.75, 0.1, 3);
}

function zoomBy(delta: number) {
  setZoom(zoom.value + delta);
}

function onZoomInput(event: Event) {
  const input = event.target as HTMLInputElement;
  const value = Number(input.value);
  if (Number.isFinite(value)) setZoom(value / 100);
}

function onWheel(event: WheelEvent) {
  if (!event.ctrlKey && !event.metaKey) return;
  event.preventDefault();
  zoomBy(event.deltaY < 0 ? 0.08 : -0.08);
}

function fitCanvas() {
  const container = canvasScrollRef.value;
  const page = currentPage.value;
  if (!container || !page) return;
  const width = container.clientWidth - 48;
  const height = container.clientHeight - 48;
  if (width <= 0 || height <= 0) return;
  const scale = Math.min(width / page.layer.width, height / page.layer.height, 2);
  setZoom(Math.max(0.1, scale));
}

async function saveCurrentPage(silent = false): Promise<boolean> {
  const page = currentPage.value;
  if (!page || !uid.value) return false;
  if (saving.value) return false;
  saving.value = true;
  saveStatus.value = "保存中...";
  try {
    const response = await displayModelApi.saveDisplayModelLayerData({
      muid: uid.value,
      pageid: page.id,
      pageName: page.name,
      pageType: 1,
      isHome: page.isHome ? 1 : 0,
      saveData: {
        layer: deepClone(page.layer),
        components: { cells: deepClone(page.cells) }
      }
    });
    const data = response?.data || {};
    const code = Number(data.code);
    if (code === 0 || code === 200 || code === 1000) {
      dirty.value = false;
      saveStatus.value = "已保存";
      if (!silent) message.success("保存成功");
      return true;
    }
    saveStatus.value = "保存失败";
    message.error(data.msg || "保存失败");
    return false;
  } catch (error) {
    saveStatus.value = "保存失败";
    message.error("保存失败，请检查网络连接");
    return false;
  } finally {
    saving.value = false;
  }
}

async function fetchPages(selectId?: string, preserveCurrent = false) {
  const response = await displayModelApi.getDisplayModelLayerData({ muid: uid.value, pageType: 1 });
  const data = response?.data || {};
  const rawList = extractPageList(data);
  const normalized = rawList.map((raw: unknown) => normalize2DPage(raw));
  if (data.model && typeof data.model === "object") {
    const modelInfo = data.model as Record<string, unknown>;
    const resolvedName = String(modelInfo.name || modelInfo.ModelName || "");
    if (resolvedName) modelName.value = resolvedName;
  }
  if (normalized.length) {
    pages.value = normalized;
  } else if (!pages.value.length) {
    pages.value = [
      {
        id: makeId("page"),
        name: "主页",
        isHome: true,
        isLogin: false,
        sortOrder: 0,
        layer: default2DLayer(),
        cells: []
      }
    ];
  } else {
    return;
  }
  let nextId = "";
  if (selectId && pages.value.some((page) => page.id === selectId)) nextId = selectId;
  if (!nextId && preserveCurrent && pages.value.some((page) => page.id === currentPageId.value)) nextId = currentPageId.value;
  if (!nextId) {
    const home = pages.value.find((page) => page.isHome);
    nextId = home ? home.id : pages.value[0].id;
  }
  currentPageId.value = nextId;
  selectedId.value = "";
  rightTab.value = "page";
  resetHistory();
  dirty.value = false;
  saveStatus.value = "已保存";
  await nextTick();
  fitCanvas();
}

async function loadModel() {
  if (!uid.value) {
    message.error("缺少应用标识");
    return;
  }
  loading.value = true;
  modelName.value = "";
  pages.value = [];
  currentPageId.value = "";
  resetHistory();
  dirty.value = false;
  try {
    await fetchPages();
  } catch (error) {
    message.error("加载应用数据失败");
    if (!pages.value.length) {
      pages.value = [
        {
          id: makeId("page"),
          name: "主页",
          isHome: true,
          isLogin: false,
          sortOrder: 0,
          layer: default2DLayer(),
          cells: []
        }
      ];
      currentPageId.value = pages.value[0].id;
    }
  } finally {
    loading.value = false;
    await nextTick();
    fitCanvas();
  }
}

async function switchPage(pageId: string) {
  if (pageId === currentPageId.value) return;
  if (dirty.value) await saveCurrentPage(true);
  const target = pages.value.find((page) => page.id === pageId);
  if (!target) return;
  currentPageId.value = pageId;
  selectedId.value = "";
  rightTab.value = "page";
  resetHistory();
  dirty.value = false;
  saveStatus.value = "已保存";
  await nextTick();
}

function openAddPage() {
  pageDialog.mode = "add";
  pageDialog.pageId = "";
  pageDialog.name = `页面 ${pages.value.length + 1}`;
  pageDialog.visible = true;
  nextTick(() => {
    pageDialogInput.value?.focus();
    pageDialogInput.value?.select();
  });
}

function openRenamePage(page: Display2DPage) {
  pageDialog.mode = "rename";
  pageDialog.pageId = page.id;
  pageDialog.name = page.name;
  pageDialog.visible = true;
  nextTick(() => {
    pageDialogInput.value?.focus();
    pageDialogInput.value?.select();
  });
}

function closePageDialog() {
  pageDialog.visible = false;
}

async function confirmPageDialog() {
  const name = pageDialog.name.trim();
  if (!name) {
    message.warning("页面名称不能为空");
    return;
  }
  const mode = pageDialog.mode;
  const targetId = pageDialog.pageId;
  pageDialog.visible = false;
  if (mode === "add") {
    await createPage(name);
  } else {
    await renamePage(targetId, name);
  }
}

async function createPage(name: string) {
  if (!uid.value) return;
  if (dirty.value) await saveCurrentPage(true);
  try {
    const response = await displayModelApi.displayModelPageAdd({ muid: uid.value, pageName: name, pageType: 1 });
    const data = response?.data || {};
    if (Number(data.code) !== 0) {
      message.error(data.msg || "新增页面失败");
      return;
    }
    const newId = String(data.pageId || data.PageId || data.page_id || data.page?.PageId || data.page?.pageId || data.data?.PageId || "");
    await fetchPages(newId || undefined);
    message.success("页面已添加");
  } catch (error) {
    message.error("新增页面失败");
  }
}

async function renamePage(pageId: string, name: string) {
  if (!pageId) return;
  try {
    const response = await displayModelApi.displayModelPageEdit({ pageid: pageId, pageName: name });
    const data = response?.data || {};
    if (Number(data.code) !== 0) {
      message.error(data.msg || "重命名失败");
      return;
    }
    const page = pages.value.find((entry) => entry.id === pageId);
    if (page) page.name = name;
    if (pageId === currentPageId.value) markDirty();
    message.success("页面已重命名");
  } catch (error) {
    message.error("重命名失败");
  }
}

async function copyCurrentPage() {
  const page = currentPage.value;
  if (!page || !uid.value) return;
  if (dirty.value) await saveCurrentPage(true);
  const oldIds = new Set(pages.value.map((entry) => entry.id));
  try {
    const response = await displayModelApi.displayModelPageCopy({ muid: uid.value, pageid: page.id });
    const data = response?.data || {};
    if (Number(data.code) !== 0) {
      message.error(data.msg || "复制页面失败");
      return;
    }
    const createdId = String(data.pageId || data.PageId || data.page_id || data.page?.PageId || data.page?.pageId || "");
    if (createdId && !oldIds.has(createdId)) {
      await fetchPages(createdId);
    } else {
      const listResponse = await displayModelApi.getDisplayModelLayerData({ muid: uid.value, pageType: 1 });
      const listData = listResponse?.data || {};
      const list = extractPageList(listData).map((raw: unknown) => normalize2DPage(raw));
      const created = list.find((entry: Display2DPage) => !oldIds.has(entry.id));
      await fetchPages(created ? created.id : undefined);
    }
    message.success("页面已复制");
  } catch (error) {
    message.error("复制页面失败");
  }
}

async function setCurrentHome() {
  const page = currentPage.value;
  if (!page || page.isHome || !uid.value) return;
  try {
    const response = await displayModelApi.displayModelPageSetHome({ muid: uid.value, pageid: page.id });
    const data = response?.data || {};
    if (Number(data.code) !== 0) {
      message.error(data.msg || "设置首页失败");
      return;
    }
    pages.value.forEach((entry) => {
      entry.isHome = entry.id === page.id;
    });
    markDirty();
    message.success("已设为首页");
  } catch (error) {
    message.error("设置首页失败");
  }
}

function deleteCurrentPage() {
  const page = currentPage.value;
  if (!page || pages.value.length <= 1) return;
  confirm({
    title: "删除页面",
    content: `确定删除页面「${page.name}」吗？此操作不可恢复。`,
    okText: "删除",
    cancelText: "取消",
    okType: "danger",
    onOk: async () => {
      try {
        const response = await displayModelApi.displayModelPageDel({ pageid: page.id, muid: uid.value });
        const data = response?.data || {};
        if (Number(data.code) !== 0) {
          message.error(data.msg || "删除页面失败");
          return;
        }
        await fetchPages();
        message.success("页面已删除");
      } catch (error) {
        message.error("删除页面失败");
      }
    }
  });
}

async function movePage(direction: number) {
  const index = pageIndex.value;
  const targetIndex = index + direction;
  if (index < 0 || targetIndex < 0 || targetIndex >= pages.value.length) return;
  const list = [...pages.value];
  const temp = list[index];
  list[index] = list[targetIndex];
  list[targetIndex] = temp;
  list.forEach((page, order) => {
    page.sortOrder = order;
  });
  pages.value = list;
  try {
    await displayModelApi.displayModelPageSort({
      muid: uid.value,
      pages: list.map((page, order) => ({ page_id: page.id, sort_order: order }))
    });
  } catch (error) {
    // 本地排序已生效，远端排序失败时下次刷新页面会恢复服务端顺序。
  }
}

function triggerImport() {
  importFileInput.value?.click();
}

function downloadText(filename: string, content: string) {
  const blob = new Blob([content], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportScene() {
  const page = currentPage.value;
  if (!page) return;
  try {
    const payload = {
      version: 1,
      pageName: page.name,
      layer: deepClone(page.layer),
      components: { cells: deepClone(page.cells) }
    };
    const encrypted = String(encryptSm(JSON.stringify(payload)));
    const safeName = (page.name || "scene").replace(/[\\/:*?"<>|]/g, "_");
    downloadText(`${safeName}.fcx2d.json`, encrypted);
    message.success("场景已导出");
  } catch (error) {
    message.error("导出失败");
  }
}

function onImportFile(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const text = String(reader.result || "").trim();
      let payload: unknown = null;
      try {
        const decrypted = String(decryptSm(text));
        payload = JSON.parse(decrypted);
      } catch {
        payload = JSON.parse(text);
      }
      const record = payload && typeof payload === "object" ? (payload as Record<string, unknown>) : {};
      const source = record.saveData && typeof record.saveData === "object" ? (record.saveData as Record<string, unknown>) : record;
      thisApplyImportedScene(source, record);
    } catch (error) {
      message.error("导入失败：文件格式不正确或已损坏");
    }
  };
  reader.readAsText(file);
  input.value = "";
}

function thisApplyImportedScene(source: Record<string, unknown>, rootRecord: Record<string, unknown>) {
  const page = currentPage.value;
  if (!page) return;
  const normalized = normalize2DPage({
    Layer: source.layer || rootRecord.layer,
    Components: source.components || rootRecord.components || source,
    PageName: rootRecord.pageName
  });
  if (!normalized.cells.length && !Array.isArray((source.components as Record<string, unknown> | undefined)?.cells)) {
    message.warning("导入文件中没有可用的场景数据");
    return;
  }
  pushHistory();
  page.layer = normalized.layer;
  page.cells = normalized.cells.map((cell, index) => {
    const nextCell = deepClone(cell);
    nextCell.id = makeId("cell");
    nextCell.zIndex = index;
    return nextCell;
  });
  selectedId.value = "";
  rightTab.value = "page";
  markDirty();
  nextTick(fitCanvas);
  message.success("场景已导入");
}

async function previewApp() {
  if (dirty.value) {
    const saved = await saveCurrentPage(true);
    if (!saved) return;
  }
  const resolved = router.resolve(`/AppRun/${uid.value}`);
  window.open(resolved.href, "_blank");
}

function goBack() {
  if (!dirty.value) {
    router.push("/Application");
    return;
  }
  confirm({
    title: "返回应用列表",
    content: "当前页面有未保存的修改，确定放弃修改并返回吗？",
    okText: "放弃并返回",
    cancelText: "继续编辑",
    onOk: () => {
      router.push("/Application");
    }
  });
}

function onKeyDown(event: KeyboardEvent) {
  const target = event.target as HTMLElement | null;
  const tagName = target?.tagName ? target.tagName.toLowerCase() : "";
  const editing = tagName === "input" || tagName === "textarea" || tagName === "select" || Boolean(target?.isContentEditable);
  const ctrl = event.ctrlKey || event.metaKey;
  if (ctrl && event.key.toLowerCase() === "s") {
    event.preventDefault();
    saveCurrentPage();
    return;
  }
  if (editing || pageDialog.visible) return;
  if (ctrl && event.key.toLowerCase() === "z") {
    event.preventDefault();
    if (event.shiftKey) redo();
    else undo();
    return;
  }
  if (ctrl && event.key.toLowerCase() === "y") {
    event.preventDefault();
    redo();
    return;
  }
  if (ctrl && event.key.toLowerCase() === "d") {
    event.preventDefault();
    duplicateSelected();
    return;
  }
  if (event.key === "Escape") {
    clearSelection();
    return;
  }
  if ((event.key === "Delete" || event.key === "Backspace") && selectedCell.value) {
    event.preventDefault();
    deleteSelected();
    return;
  }
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key) && selectedCell.value && currentPage.value) {
    event.preventDefault();
    const page = currentPage.value;
    const cell = selectedCell.value;
    const step = event.shiftKey ? 10 : 1;
    pushHistory();
    if (event.key === "ArrowLeft") cell.x = clamp(cell.x - step, 0, Math.max(0, page.layer.width - cell.width));
    if (event.key === "ArrowRight") cell.x = clamp(cell.x + step, 0, Math.max(0, page.layer.width - cell.width));
    if (event.key === "ArrowUp") cell.y = clamp(cell.y - step, 0, Math.max(0, page.layer.height - cell.height));
    if (event.key === "ArrowDown") cell.y = clamp(cell.y + step, 0, Math.max(0, page.layer.height - cell.height));
    markDirty();
  }
}

let resizeObserver: ResizeObserver | null = null;

onMounted(() => {
  window.addEventListener("keydown", onKeyDown);
  if (typeof ResizeObserver !== "undefined" && canvasScrollRef.value) {
    resizeObserver = new ResizeObserver(() => {
      // 容器尺寸变化时仅调整可视区域，不强制改变用户缩放。
    });
    resizeObserver.observe(canvasScrollRef.value);
  }
  loadModel();
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeyDown);
  stopDragListeners();
  resizeObserver?.disconnect();
  resizeObserver = null;
});

watch(
  () => route.params.uid,
  (next, prev) => {
    if (next && next !== prev) {
      loadModel();
    }
  }
);

defineExpose({ loadModel, saveCurrentPage, fitCanvas });
</script>

<style scoped>
.de-root {
  position: fixed;
  inset: 0;
  z-index: 1200;
  display: flex;
  flex-direction: column;
  background: #0d1622;
  color: #dbe7f3;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", sans-serif;
  font-size: 13px;
  overflow: hidden;
}

.de-topbar {
  height: 48px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 12px;
  background: #101d2d;
  border-bottom: 1px solid #1d3048;
  box-sizing: border-box;
}

.de-topbar-left,
.de-topbar-center,
.de-topbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.de-topbar-center {
  flex: 1;
  justify-content: center;
  flex-wrap: nowrap;
  overflow: hidden;
}

.de-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.de-title {
  font-size: 14px;
  font-weight: 600;
  color: #f0f7ff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 180px;
}

.de-subtitle {
  color: #7f9ab5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 130px;
}

.de-divider-dot {
  width: 1px;
  height: 14px;
  background: #2a4160;
}

.de-dirty-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #faad14;
  flex-shrink: 0;
}

.de-tool-group {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 8px;
  border-left: 1px solid #21354e;
  height: 30px;
}

.de-tool-group:first-child {
  border-left: none;
}

.de-btn {
  height: 28px;
  padding: 0 10px;
  border-radius: 4px;
  border: 1px solid #2a4160;
  background: #152538;
  color: #dbe7f3;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s, border-color 0.15s, color 0.15s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.de-btn:hover:not(:disabled) {
  background: #1d334d;
  border-color: #3d6a97;
  color: #ffffff;
}

.de-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.de-btn-primary {
  background: #1677ff;
  border-color: #1677ff;
  color: #ffffff;
}

.de-btn-primary:hover:not(:disabled) {
  background: #4096ff;
  border-color: #4096ff;
}

.de-btn-danger {
  border-color: #7a2a2a;
  color: #ff9c9c;
  background: #2a1515;
}

.de-btn-danger:hover:not(:disabled) {
  background: #3d1d1d;
  border-color: #a13a3a;
  color: #ffc2c2;
}

.de-btn-small {
  height: 25px;
  padding: 0 8px;
  font-size: 12px;
}

.de-btn-block {
  width: 100%;
}

.de-btn-icon {
  width: 26px;
  padding: 0;
}

.de-back {
  padding: 0 10px;
}

.de-toggle-btn {
  height: 26px;
  padding: 0 8px;
  border-radius: 4px;
  border: 1px solid transparent;
  background: transparent;
  color: #8fa9c2;
  font-size: 12px;
  cursor: pointer;
}

.de-toggle-btn.active {
  background: rgba(54, 207, 201, 0.14);
  border-color: rgba(54, 207, 201, 0.55);
  color: #5cdbd3;
}

.de-zoom-input {
  width: 46px;
  height: 26px;
  border-radius: 4px;
  border: 1px solid #2a4160;
  background: #0e1a29;
  color: #dbe7f3;
  text-align: center;
  font-size: 12px;
  outline: none;
  -moz-appearance: textfield;
}

.de-zoom-input::-webkit-outer-spin-button,
.de-zoom-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.de-zoom-unit {
  font-size: 12px;
  color: #7f9ab5;
  margin-left: -4px;
}

.de-save-status {
  font-size: 12px;
  color: #8fa9c2;
  white-space: nowrap;
}

.de-body {
  flex: 1;
  min-height: 0;
  display: flex;
}

.de-left {
  width: 244px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: #101d2d;
  border-right: 1px solid #1d3048;
  min-height: 0;
}

.de-panel-title {
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  border-bottom: 1px solid #1d3048;
  font-weight: 600;
  color: #e8f2fc;
  flex-shrink: 0;
}

.de-panel-sub {
  font-size: 11px;
  font-weight: 400;
  color: #6f8aa5;
}

.de-search-box {
  position: relative;
  padding: 8px 10px;
  flex-shrink: 0;
}

.de-search-box .de-input {
  padding-right: 26px;
}

.de-search-clear {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #7f9ab5;
  font-size: 16px;
  cursor: pointer;
  line-height: 1;
}

.de-input,
.de-textarea {
  width: 100%;
  box-sizing: border-box;
  border-radius: 4px;
  border: 1px solid #2a4160;
  background: #0b1522;
  color: #e6f0fa;
  padding: 0 8px;
  font-size: 12px;
  outline: none;
  transition: border-color 0.15s;
}

.de-input {
  height: 28px;
}

.de-textarea {
  padding: 6px 8px;
  resize: vertical;
  font-family: inherit;
  line-height: 1.4;
}

.de-input:focus,
.de-textarea:focus {
  border-color: #36cfc9;
}

.de-palette-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 10px 10px;
}

.de-palette-scroll::-webkit-scrollbar,
.de-right-scroll::-webkit-scrollbar {
  width: 6px;
}

.de-palette-scroll::-webkit-scrollbar-thumb,
.de-right-scroll::-webkit-scrollbar-thumb {
  background: #2a4160;
  border-radius: 3px;
}

.de-palette-group {
  margin-bottom: 10px;
}

.de-group-header {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 4px;
  border: none;
  background: transparent;
  color: #a9c3db;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  text-align: left;
}

.de-group-arrow {
  width: 0;
  height: 0;
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-top: 5px solid #6f8aa5;
  transition: transform 0.15s;
  flex-shrink: 0;
}

.de-group-arrow.collapsed {
  transform: rotate(-90deg);
}

.de-group-name {
  flex: 1;
}

.de-group-count {
  font-size: 11px;
  color: #5f7c99;
  font-weight: 400;
}

.de-palette-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.de-palette-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 6px 2px;
  border-radius: 5px;
  border: 1px solid #1f344d;
  background: #0d1928;
  color: #b9d2ea;
  cursor: grab;
  transition: border-color 0.15s, background 0.15s;
  min-height: 66px;
}

.de-palette-item:hover {
  border-color: #36cfc9;
  background: #132438;
}

.de-palette-item:active {
  cursor: grabbing;
}

.de-palette-thumb {
  width: 46px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  pointer-events: none;
  font-size: 9px;
}

.de-palette-thumb :deep(.d2-cell-view) {
  font-size: 9px;
}

.de-palette-name {
  font-size: 11px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
  pointer-events: none;
}

.de-empty-tip {
  grid-column: 1 / -1;
  text-align: center;
  color: #6f8aa5;
  padding: 20px 0;
  font-size: 12px;
}

.de-left-footer {
  flex-shrink: 0;
  padding: 10px;
  border-top: 1px solid #1d3048;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.de-hidden-input {
  display: none;
}

.de-center {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  position: relative;
}

.de-canvas-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  background: #0a121d;
  background-image: radial-gradient(circle at 50% 0%, rgba(54, 207, 201, 0.06), transparent 60%);
  padding: 24px;
  box-sizing: border-box;
  position: relative;
}

.de-canvas-wrapper {
  position: relative;
  margin: 0 auto;
}

.de-stage {
  position: absolute;
  left: 0;
  top: 0;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
  outline: 1px solid #24405c;
}

.de-stage-grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: linear-gradient(rgba(116, 217, 239, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(116, 217, 239, 0.08) 1px, transparent 1px);
  background-size: 24px 24px;
  z-index: 0;
}

.de-cell {
  cursor: move;
  box-sizing: border-box;
}

.de-cell:hover {
  outline: 1px dashed rgba(116, 217, 239, 0.65);
  outline-offset: 0;
}

.de-cell.selected {
  outline: 1px solid #36cfc9;
  outline-offset: 0;
  box-shadow: 0 0 0 1px rgba(54, 207, 201, 0.35);
}

.de-cell.hidden {
  opacity: 0.28 !important;
}

.de-handle {
  position: absolute;
  width: 9px;
  height: 9px;
  background: #ffffff;
  border: 1px solid #1677ff;
  border-radius: 2px;
  z-index: 999;
  box-sizing: border-box;
}

.de-handle-nw {
  left: -5px;
  top: -5px;
  cursor: nwse-resize;
}

.de-handle-n {
  left: 50%;
  top: -5px;
  margin-left: -4px;
  cursor: ns-resize;
}

.de-handle-ne {
  right: -5px;
  top: -5px;
  cursor: nesw-resize;
}

.de-handle-e {
  right: -5px;
  top: 50%;
  margin-top: -4px;
  cursor: ew-resize;
}

.de-handle-se {
  right: -5px;
  bottom: -5px;
  cursor: nwse-resize;
}

.de-handle-s {
  left: 50%;
  bottom: -5px;
  margin-left: -4px;
  cursor: ns-resize;
}

.de-handle-sw {
  left: -5px;
  bottom: -5px;
  cursor: nesw-resize;
}

.de-handle-w {
  left: -5px;
  top: 50%;
  margin-top: -4px;
  cursor: ew-resize;
}

.de-empty-canvas {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: rgba(160, 190, 220, 0.55);
  pointer-events: none;
  text-align: center;
  padding: 24px;
}

.de-empty-canvas-title {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 2px;
}

.de-empty-canvas-desc {
  font-size: 13px;
}

.de-loading-mask {
  position: absolute;
  inset: 0;
  background: rgba(8, 15, 24, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #9fe8ff;
  z-index: 20;
}

.de-spinner {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid rgba(54, 207, 201, 0.25);
  border-top-color: #36cfc9;
  animation: de-spin 0.8s linear infinite;
}

@keyframes de-spin {
  to {
    transform: rotate(360deg);
  }
}

.de-pages-bar {
  height: 40px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 0 12px;
  background: #101d2d;
  border-top: 1px solid #1d3048;
  box-sizing: border-box;
}

.de-pages-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow-x: auto;
  min-width: 0;
  flex: 1;
  height: 100%;
}

.de-page-tab {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 8px;
  border-radius: 4px;
  background: #132235;
  border: 1px solid transparent;
  color: #9db8d2;
  cursor: pointer;
  white-space: nowrap;
  font-size: 12px;
  flex-shrink: 0;
}

.de-page-tab:hover {
  border-color: #2d4e70;
  color: #dbe7f3;
}

.de-page-tab.active {
  background: rgba(54, 207, 201, 0.14);
  border-color: rgba(54, 207, 201, 0.55);
  color: #5cdbd3;
}

.de-page-home {
  font-size: 10px;
  padding: 0 4px;
  height: 16px;
  line-height: 16px;
  border-radius: 2px;
  background: rgba(250, 173, 20, 0.22);
  color: #ffd666;
}

.de-page-name {
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.de-page-edit {
  border: none;
  background: transparent;
  color: #7f9ab5;
  font-size: 11px;
  cursor: pointer;
  padding: 0 2px;
}

.de-page-edit:hover {
  color: #36cfc9;
}

.de-pages-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.de-right {
  width: 286px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: #101d2d;
  border-left: 1px solid #1d3048;
  min-height: 0;
}

.de-right-tabs {
  display: flex;
  height: 38px;
  flex-shrink: 0;
  border-bottom: 1px solid #1d3048;
}

.de-right-tab {
  flex: 1;
  border: none;
  background: transparent;
  color: #8fa9c2;
  font-size: 12px;
  cursor: pointer;
  position: relative;
}

.de-right-tab:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.de-right-tab.active {
  color: #5cdbd3;
  font-weight: 600;
}

.de-right-tab.active::after {
  content: "";
  position: absolute;
  left: 20%;
  right: 20%;
  bottom: 0;
  height: 2px;
  background: #36cfc9;
  border-radius: 1px;
}

.de-right-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 12px 20px;
}

.de-section {
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #1b2d42;
}

.de-section:last-child {
  border-bottom: none;
}

.de-section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 600;
  color: #b9d2ea;
  margin-bottom: 10px;
  letter-spacing: 0.3px;
}

.de-shape-badge {
  font-size: 11px;
  font-weight: 400;
  color: #5cdbd3;
  background: rgba(54, 207, 201, 0.12);
  padding: 1px 6px;
  border-radius: 3px;
}

.de-field {
  margin-bottom: 9px;
}

.de-field > label {
  display: block;
  font-size: 11px;
  color: #7f9ab5;
  margin-bottom: 4px;
}

.de-field-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.de-color-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.de-color-input {
  width: 30px;
  height: 28px;
  padding: 1px;
  border: 1px solid #2a4160;
  border-radius: 4px;
  background: #0b1522;
  cursor: pointer;
  flex-shrink: 0;
}

.de-check-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #b9d2ea;
  margin: 8px 0;
  cursor: pointer;
}

.de-check-row input {
  accent-color: #36cfc9;
}

.de-info-box {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px;
  border-radius: 4px;
  background: #0b1522;
  border: 1px solid #1d3048;
  font-size: 11px;
  color: #8fa9c2;
  word-break: break-all;
}

.de-quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.de-align-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 5px;
  margin-top: 6px;
}

.de-modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(3, 8, 14, 0.6);
  z-index: 2100;
  display: flex;
  align-items: center;
  justify-content: center;
}

.de-modal {
  width: 340px;
  border-radius: 8px;
  background: #132235;
  border: 1px solid #2a4160;
  box-shadow: 0 16px 50px rgba(0, 0, 0, 0.5);
  padding: 18px;
  box-sizing: border-box;
}

.de-modal-title {
  font-size: 14px;
  font-weight: 600;
  color: #f0f7ff;
  margin-bottom: 12px;
}

.de-modal-input {
  height: 32px;
  font-size: 13px;
}

.de-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 16px;
}
</style>
