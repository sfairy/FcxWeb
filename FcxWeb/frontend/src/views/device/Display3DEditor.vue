<template>
  <div class="d3e-root">
    <header class="d3e-topbar">
      <div class="d3e-topbar-left">
        <button class="d3e-btn" type="button" title="返回数字孪生列表" @click="goBack">返回</button>
        <div class="d3e-title-wrap">
          <span class="d3e-title">{{ modelName || "3D 数字孪生" }}</span>
          <span class="d3e-split"></span>
          <span class="d3e-subtitle">{{ currentPage ? currentPage.name : "加载中..." }}</span>
          <span v-if="dirty" class="d3e-dirty-dot" title="有未保存的修改"></span>
        </div>
      </div>

      <div class="d3e-topbar-center">
        <div class="d3e-tool-group">
          <button class="d3e-btn d3e-btn-primary" type="button" :disabled="saving || !currentPage" @click="saveCurrentPage()">
            {{ saving ? "保存中..." : "保存" }}
          </button>
          <button class="d3e-btn" type="button" :disabled="!currentPage || saving" @click="previewApp">预览</button>
        </div>
        <div class="d3e-tool-group">
          <button class="d3e-btn" type="button" @click="triggerImport">导入</button>
          <button class="d3e-btn" type="button" :disabled="!currentPage" @click="exportScene">导出</button>
          <input ref="importFileInput" class="d3e-hidden-input" type="file" accept=".json,application/json,text/plain" @change="onImportFile" />
        </div>
        <div class="d3e-tool-group">
          <button class="d3e-btn" type="button" :disabled="!undoStack.length" @click="undo">撤销</button>
          <button class="d3e-btn" type="button" :disabled="!redoStack.length" @click="redo">重做</button>
        </div>
        <div class="d3e-tool-group">
          <button class="d3e-tool-btn" :class="{ active: toolMode === 'select' }" type="button" title="选择 (Q)" @click="setToolMode('select')">选择</button>
          <button class="d3e-tool-btn" :class="{ active: toolMode === 'translate' }" type="button" title="移动 (W)" @click="setToolMode('translate')">移动</button>
          <button class="d3e-tool-btn" :class="{ active: toolMode === 'rotate' }" type="button" title="旋转 (E)" @click="setToolMode('rotate')">旋转</button>
          <button class="d3e-tool-btn" :class="{ active: toolMode === 'scale' }" type="button" title="缩放 (R)" @click="setToolMode('scale')">缩放</button>
        </div>
        <div class="d3e-tool-group">
          <button class="d3e-btn" type="button" @click="setCameraView('perspective')">透视</button>
          <button class="d3e-btn" type="button" @click="setCameraView('top')">顶视</button>
          <button class="d3e-btn" type="button" @click="setCameraView('front')">正视</button>
          <button class="d3e-btn" type="button" @click="setCameraView('side')">侧视</button>
          <button class="d3e-btn" type="button" title="聚焦全部 (F)" @click="setCameraView('focus')">聚焦</button>
          <button class="d3e-btn" type="button" @click="setCameraView('panorama')">全景</button>
        </div>
        <div class="d3e-tool-group">
          <button class="d3e-btn" type="button" @click="validateScene">检查</button>
          <button class="d3e-btn" type="button" :disabled="!currentPage" @click="applyDemoTemplate">模板</button>
        </div>
      </div>

      <div class="d3e-topbar-right">
        <span class="d3e-save-status">{{ saveStatus }}</span>
      </div>
    </header>

    <div class="d3e-body">
      <aside class="d3e-left">
        <div class="d3e-panel-title">
          <span>3D 组件库</span>
          <span class="d3e-panel-sub">{{ primitiveItems.length + industrialItems.length }} 个模型</span>
        </div>
        <div class="d3e-search-box">
          <input v-model="searchKeyword" class="d3e-input" type="text" placeholder="搜索 3D 组件..." />
          <button v-if="searchKeyword" class="d3e-search-clear" type="button" @click="searchKeyword = ''">×</button>
        </div>
        <div class="d3e-left-scroll">
          <template v-if="!searchKeyword.trim()">
            <div class="d3e-palette-section">
              <div class="d3e-section-label">基础几何体</div>
              <div class="d3e-palette-grid">
                <button
                  v-for="item in primitiveItems"
                  :key="item.type"
                  class="d3e-palette-item"
                  type="button"
                  :title="`添加${item.name}`"
                  @click="addObjectByType(item.type, item.name)"
                >
                  <span class="d3e-palette-glyph">{{ item.glyph }}</span>
                  <span class="d3e-palette-name">{{ item.name }}</span>
                </button>
              </div>
            </div>
            <div class="d3e-palette-section">
              <div class="d3e-section-label">工业设备模型</div>
              <div class="d3e-palette-grid">
                <button
                  v-for="item in industrialItems"
                  :key="item.type"
                  class="d3e-palette-item"
                  type="button"
                  :title="`添加${item.name}`"
                  @click="addObjectByType(item.type, item.name)"
                >
                  <span class="d3e-palette-glyph industrial">{{ item.glyph }}</span>
                  <span class="d3e-palette-name">{{ item.name }}</span>
                </button>
              </div>
            </div>
          </template>
          <template v-else>
            <div class="d3e-palette-section">
              <div class="d3e-section-label">搜索结果</div>
              <div class="d3e-palette-grid">
                <button
                  v-for="item in filteredPaletteItems"
                  :key="item.type"
                  class="d3e-palette-item"
                  type="button"
                  :title="`添加${item.name}`"
                  @click="addObjectByType(item.type, item.name)"
                >
                  <span class="d3e-palette-glyph" :class="{ industrial: item.group === 'industrial' }">{{ item.glyph }}</span>
                  <span class="d3e-palette-name">{{ item.name }}</span>
                </button>
                <div v-if="!filteredPaletteItems.length" class="d3e-empty-tip">未找到匹配的 3D 组件</div>
              </div>
            </div>
          </template>

          <div class="d3e-palette-section">
            <div class="d3e-section-label">外部 3D 模型</div>
            <button class="d3e-btn d3e-btn-block" type="button" @click="triggerGltfUpload">导入 GLTF / GLB 模型</button>
            <input ref="gltfFileInput" class="d3e-hidden-input" type="file" accept=".gltf,.glb,model/gltf+json,model/gltf-binary" @change="onGltfFileChange" />
            <div class="d3e-hint-text">支持 .glb 或内嵌资源的 .gltf，文件不超过 8MB</div>
          </div>

          <div class="d3e-palette-section d3e-hierarchy">
            <div class="d3e-section-label d3e-hierarchy-title">
              <span>场景对象</span>
              <span class="d3e-count-badge">{{ currentPage ? currentPage.objects.length : 0 }}</span>
            </div>
            <div v-if="currentPage && currentPage.objects.length" class="d3e-obj-list">
              <div
                v-for="obj in currentPage.objects"
                :key="obj.id"
                class="d3e-obj-row"
                :class="{ active: obj.id === selectedObjectId, hidden: obj.visible === false }"
                @click="selectObject(obj.id)"
              >
                <span class="d3e-obj-glyph">{{ objectGlyph(obj.type) }}</span>
                <span class="d3e-obj-name" :title="obj.name">{{ obj.name }}</span>
                <button class="d3e-obj-btn" type="button" :title="obj.visible === false ? '显示对象' : '隐藏对象'" @click.stop="toggleObjectVisibility(obj)">
                  {{ obj.visible === false ? "隐" : "显" }}
                </button>
                <button class="d3e-obj-btn danger" type="button" title="删除对象" @click.stop="deleteObjectById(obj.id)">删</button>
              </div>
            </div>
            <div v-else class="d3e-empty-tip">场景中暂无对象</div>
          </div>
        </div>
      </aside>

      <main class="d3e-center">
        <div class="d3e-stage-area">
          <div ref="viewportEl" class="d3e-viewport">
            <canvas ref="canvasEl" class="d3e-canvas"></canvas>
            <div v-if="webglError" class="d3e-webgl-error">{{ webglError }}</div>
            <div v-if="!loading && currentPage && !currentPage.objects.length && !webglError" class="d3e-stage-empty">
              <div class="d3e-stage-empty-title">3D 场景为空</div>
              <div class="d3e-stage-empty-desc">从左侧组件库添加几何体或工业设备模型，也可以导入 GLTF/GLB 模型</div>
              <button class="d3e-btn d3e-btn-primary" type="button" @click="applyDemoTemplate">一键生成示例场景</button>
            </div>
            <div class="d3e-overlay-top">
              <span class="d3e-overlay-badge">{{ toolModeLabel }}</span>
              <span v-if="selectedObject" class="d3e-overlay-selected">已选中：{{ selectedObject.name }}</span>
              <span v-else class="d3e-overlay-selected">未选中对象</span>
            </div>
            <div class="d3e-overlay-bottom">
              <span>左键选择 / 拖拽旋转视角</span>
              <span>滚轮缩放视角</span>
              <span>右键平移视角</span>
              <span>W/E/R 切换变换工具</span>
            </div>
            <div v-if="loading" class="d3e-loading-mask">
              <span class="d3e-spinner"></span>
              <span>正在加载 3D 场景...</span>
            </div>
          </div>

          <footer class="d3e-pages-bar">
            <div class="d3e-pages-tabs">
              <div
                v-for="page in pages"
                :key="page.id"
                class="d3e-page-tab"
                :class="{ active: page.id === currentPageId }"
                @click="switchPage(page.id)"
              >
                <span v-if="page.isHome" class="d3e-page-home">首页</span>
                <span class="d3e-page-name">{{ page.name }}</span>
                <button v-if="page.id === currentPageId" class="d3e-page-edit" type="button" title="重命名页面" @click.stop="openRenamePage(page)">改名</button>
              </div>
            </div>
            <div class="d3e-pages-actions">
              <button class="d3e-btn d3e-btn-small" type="button" @click="openAddPage">+ 新增页面</button>
              <button class="d3e-btn d3e-btn-small" type="button" :disabled="!currentPage" @click="copyCurrentPage">复制页面</button>
              <button class="d3e-btn d3e-btn-small" type="button" :disabled="!currentPage || currentPage.isHome" @click="setCurrentHome">设为首页</button>
              <button class="d3e-btn d3e-btn-small" type="button" :disabled="pageIndex <= 0" @click="movePage(-1)">&lt;</button>
              <button class="d3e-btn d3e-btn-small" type="button" :disabled="pageIndex < 0 || pageIndex >= pages.length - 1" @click="movePage(1)">&gt;</button>
              <button class="d3e-btn d3e-btn-small d3e-btn-danger" type="button" :disabled="pages.length <= 1 || !currentPage" @click="deleteCurrentPage">删除页面</button>
            </div>
          </footer>
        </div>
      </main>

      <aside class="d3e-right">
        <div class="d3e-right-tabs">
          <button class="d3e-right-tab" :class="{ active: rightTab === 'object' && !!selectedObject }" type="button" @click="rightTab = 'object'">
            对象属性
          </button>
          <button class="d3e-right-tab" :class="{ active: rightTab === 'scene' || !selectedObject }" type="button" @click="rightTab = 'scene'">
            场景设置
          </button>
        </div>

        <div class="d3e-right-scroll">
          <template v-if="rightTab === 'object' && selectedObject">
            <div class="d3e-section">
              <div class="d3e-section-title">
                <span>对象信息</span>
                <span class="d3e-type-badge">{{ selectedObject.type }}</span>
              </div>
              <div class="d3e-field">
                <label>对象名称</label>
                <input v-model="selectedObject.name" class="d3e-input" type="text" @input="onSelectedNameInput" />
              </div>
              <label class="d3e-check-row">
                <input type="checkbox" :checked="selectedObject.visible !== false" @change="onSelectedVisibleChange" />
                <span>在场景中显示</span>
              </label>
            </div>

            <div class="d3e-section">
              <div class="d3e-section-title">变换</div>
              <div class="d3e-vector-title">位置 (X / Y / Z)</div>
              <div class="d3e-vector-grid">
                <input v-model.number="selectedObject.x" class="d3e-input" type="number" step="0.1" @change="updateSelectedTransform" />
                <input v-model.number="selectedObject.y" class="d3e-input" type="number" step="0.1" @change="updateSelectedTransform" />
                <input v-model.number="selectedObject.z" class="d3e-input" type="number" step="0.1" @change="updateSelectedTransform" />
              </div>
              <div class="d3e-vector-title">旋转 (度)</div>
              <div class="d3e-vector-grid">
                <input v-model.number="selectedObject.rx" class="d3e-input" type="number" step="1" @change="updateSelectedTransform" />
                <input v-model.number="selectedObject.ry" class="d3e-input" type="number" step="1" @change="updateSelectedTransform" />
                <input v-model.number="selectedObject.rz" class="d3e-input" type="number" step="1" @change="updateSelectedTransform" />
              </div>
              <div class="d3e-vector-title">缩放 (X / Y / Z)</div>
              <div class="d3e-vector-grid">
                <input v-model.number="selectedObject.sx" class="d3e-input" type="number" step="0.1" @change="updateSelectedTransform" />
                <input v-model.number="selectedObject.sy" class="d3e-input" type="number" step="0.1" @change="updateSelectedTransform" />
                <input v-model.number="selectedObject.sz" class="d3e-input" type="number" step="0.1" @change="updateSelectedTransform" />
              </div>
              <div class="d3e-quick-actions">
                <button class="d3e-btn d3e-btn-small" type="button" @click="resetSelectedTransform">重置变换</button>
                <button class="d3e-btn d3e-btn-small" type="button" @click="setCameraView('focusObject')">聚焦对象</button>
              </div>
            </div>

            <div class="d3e-section">
              <div class="d3e-section-title">材质与外观</div>
              <div class="d3e-field">
                <label>基础颜色</label>
                <div class="d3e-color-row">
                  <input class="d3e-color-input" type="color" :value="safeColor(selectedObject.color)" @input="onSelectedColorInput" />
                  <input v-model="selectedObject.color" class="d3e-input" type="text" @input="onSelectedColorTextInput" />
                </div>
                <div v-if="selectedObject.isExternalModel || selectedObject.type === 'gltf'" class="d3e-hint-text">修改外部模型颜色后将覆盖其原始材质颜色</div>
              </div>
              <div class="d3e-field">
                <label>不透明度：{{ Number(selectedObject.opacity ?? 1).toFixed(2) }}</label>
                <input v-model.number="selectedObject.opacity" class="d3e-range" type="range" min="0.05" max="1" step="0.05" @input="updateSelectedAppearance" />
              </div>
              <div class="d3e-field">
                <label>金属度：{{ Number(selectedObject.metalness ?? 0.25).toFixed(2) }}</label>
                <input v-model.number="selectedObject.metalness" class="d3e-range" type="range" min="0" max="1" step="0.05" @input="updateSelectedAppearance" />
              </div>
              <div class="d3e-field">
                <label>粗糙度：{{ Number(selectedObject.roughness ?? 0.55).toFixed(2) }}</label>
                <input v-model.number="selectedObject.roughness" class="d3e-range" type="range" min="0" max="1" step="0.05" @input="updateSelectedAppearance" />
              </div>
            </div>

            <div class="d3e-section">
              <div class="d3e-section-title">数据绑定</div>
              <div class="d3e-field">
                <label>变量标识</label>
                <input v-model="selectedObject.dataBinding" class="d3e-input" type="text" placeholder="例如 pump.01.running" @input="markDirty" />
              </div>
              <div v-if="selectedObject.isExternalModel || selectedObject.type === 'gltf'" class="d3e-info-box">
                <span>外部模型：{{ selectedObject.modelName || "GLTF / GLB" }}</span>
                <span>模型数据大小：{{ Math.round((selectedObject.modelUrl || "").length / 1024) }} KB</span>
              </div>
            </div>

            <div class="d3e-section">
              <div class="d3e-section-title">对象操作</div>
              <div class="d3e-quick-actions">
                <button class="d3e-btn" type="button" @click="duplicateSelectedObject">复制对象</button>
                <button class="d3e-btn d3e-btn-danger" type="button" @click="deleteSelectedObject">删除对象</button>
              </div>
            </div>
          </template>

          <template v-else-if="currentPage">
            <div class="d3e-section">
              <div class="d3e-section-title">环境预设</div>
              <div class="d3e-field">
                <label>天空 / 背景氛围</label>
                <select class="d3e-select" :value="currentPage.settings.environmentPreset || 'sky'" @change="onPresetSelect">
                  <option value="sky">晴朗天空</option>
                  <option value="sunset">日落黄昏</option>
                  <option value="ocean">海洋蓝</option>
                  <option value="forest">森林绿</option>
                  <option value="twilight">暮光紫</option>
                  <option value="night">深空夜色</option>
                </select>
              </div>
              <div class="d3e-field">
                <label>背景模式</label>
                <select v-model="currentPage.settings.backgroundMode" class="d3e-select" @change="onSceneSettingsChanged">
                  <option value="gradient">渐变背景</option>
                  <option value="solid">纯色背景</option>
                </select>
              </div>
              <div class="d3e-field-grid-2">
                <div class="d3e-field">
                  <label>背景色 1</label>
                  <div class="d3e-color-row">
                    <input v-model="currentPage.settings.backgroundColor" class="d3e-color-input" type="color" @input="onSceneSettingsChanged" />
                  </div>
                </div>
                <div class="d3e-field">
                  <label>背景色 2</label>
                  <div class="d3e-color-row">
                    <input v-model="currentPage.settings.backgroundColor2" class="d3e-color-input" type="color" :disabled="currentPage.settings.backgroundMode === 'solid'" @input="onSceneSettingsChanged" />
                  </div>
                </div>
              </div>
            </div>

            <div class="d3e-section">
              <div class="d3e-section-title">地面与网格</div>
              <label class="d3e-check-row">
                <input v-model="currentPage.settings.groundEnabled" type="checkbox" @change="onSceneSettingsChanged" />
                <span>显示地面</span>
              </label>
              <div class="d3e-field">
                <label>地面样式</label>
                <select v-model="currentPage.settings.groundStyle" class="d3e-select" @change="onSceneSettingsChanged">
                  <option value="slate">深灰岩板</option>
                  <option value="sand">浅色沙地</option>
                  <option value="oceanDark">深海暗蓝</option>
                  <option value="grass">工业草绿</option>
                </select>
              </div>
              <div class="d3e-field-grid-2">
                <div class="d3e-field">
                  <label>网格尺寸</label>
                  <input v-model.number="currentPage.settings.size" class="d3e-input" type="number" min="10" max="2000" step="10" @change="onSceneSettingsChanged" />
                </div>
                <div class="d3e-field">
                  <label>网格分段</label>
                  <input v-model.number="currentPage.settings.divisions" class="d3e-input" type="number" min="2" max="240" step="1" @change="onSceneSettingsChanged" />
                </div>
              </div>
              <div class="d3e-field-grid-2">
                <div class="d3e-field">
                  <label>中心线颜色</label>
                  <input v-model="currentPage.settings.colorCenterLine" class="d3e-color-input" type="color" @input="onSceneSettingsChanged" />
                </div>
                <div class="d3e-field">
                  <label>网格线颜色</label>
                  <input v-model="currentPage.settings.colorGrid" class="d3e-color-input" type="color" @input="onSceneSettingsChanged" />
                </div>
              </div>
            </div>

            <div class="d3e-section">
              <div class="d3e-section-title">灯光设置</div>
              <div class="d3e-field">
                <label>环境光颜色</label>
                <div class="d3e-color-row">
                  <input v-model="currentPage.settings.lightSettings.ambientColor" class="d3e-color-input" type="color" @input="onSceneSettingsChanged" />
                  <input v-model="currentPage.settings.lightSettings.ambientColor" class="d3e-input" type="text" @input="onSceneSettingsChanged" />
                </div>
              </div>
              <div class="d3e-field">
                <label>环境光强度：{{ Number(currentPage.settings.lightSettings.ambientIntensity).toFixed(2) }}</label>
                <input v-model.number="currentPage.settings.lightSettings.ambientIntensity" class="d3e-range" type="range" min="0" max="3" step="0.05" @input="onSceneSettingsChanged" />
              </div>
              <div class="d3e-field">
                <label>环境反射强度：{{ Number(currentPage.settings.lightSettings.envIntensity).toFixed(2) }}</label>
                <input v-model.number="currentPage.settings.lightSettings.envIntensity" class="d3e-range" type="range" min="0" max="3" step="0.05" @input="onSceneSettingsChanged" />
              </div>
              <div class="d3e-field">
                <label>主光颜色</label>
                <div class="d3e-color-row">
                  <input v-model="currentPage.settings.lightSettings.directionalColor" class="d3e-color-input" type="color" @input="onSceneSettingsChanged" />
                  <input v-model="currentPage.settings.lightSettings.directionalColor" class="d3e-input" type="text" @input="onSceneSettingsChanged" />
                </div>
              </div>
              <div class="d3e-field">
                <label>主光强度：{{ Number(currentPage.settings.lightSettings.directionalIntensity).toFixed(2) }}</label>
                <input v-model.number="currentPage.settings.lightSettings.directionalIntensity" class="d3e-range" type="range" min="0" max="4" step="0.05" @input="onSceneSettingsChanged" />
              </div>
            </div>

            <div class="d3e-section">
              <div class="d3e-section-title">场景信息</div>
              <div class="d3e-info-box">
                <span>对象数量：{{ currentPage.objects.length }}</span>
                <span>页面分辨率：自适应 WebGL 视口</span>
                <span>页面 ID：{{ currentPage.id }}</span>
              </div>
              <div class="d3e-quick-actions">
                <button class="d3e-btn d3e-btn-small" type="button" @click="setCameraView('focus')">聚焦全部对象</button>
                <button class="d3e-btn d3e-btn-small" type="button" @click="setCameraView('panorama')">重置视角</button>
              </div>
            </div>
          </template>
        </div>
      </aside>
    </div>

    <div v-if="pageDialog.visible" class="d3e-modal-mask" @click.self="closePageDialog">
      <div class="d3e-modal">
        <div class="d3e-modal-title">{{ pageDialog.mode === "add" ? "新增页面" : "重命名页面" }}</div>
        <input
          ref="pageDialogInput"
          v-model="pageDialog.name"
          class="d3e-input d3e-modal-input"
          type="text"
          maxlength="40"
          placeholder="请输入页面名称"
          @keyup.enter="confirmPageDialog"
          @keyup.esc="closePageDialog"
        />
        <div class="d3e-modal-actions">
          <button class="d3e-btn" type="button" @click="closePageDialog">取消</button>
          <button class="d3e-btn d3e-btn-primary" type="button" @click="confirmPageDialog">确定</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { TransformControls } from "three/examples/jsm/controls/TransformControls.js";
import { message, confirm } from "@/utils/feedback";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import { encryptSm, decryptSm } from "@/utils/modules/Sm4Crypto";
import {
  applyEnvironmentPreset,
  applyObjectAppearance,
  applyObjectTransform,
  createObjectGroup,
  createSceneBackground,
  createSceneEnvironment,
  createSceneLightRig,
  disposeEnvironment,
  disposeObject3D,
  fitCameraToObjects,
  radToDeg,
  updateSceneLightRig,
  type SceneEnvironmentGroup,
  type SceneLightRig
} from "./threeScene";
import {
  deepClone,
  default3DLayer,
  default3DSettings,
  defaultObjectName,
  extractPageList,
  makeId,
  normalize3DObject,
  normalize3DPage,
  normalize3DSettings,
  type Display3DObject,
  type Display3DSceneSettings,
  type Display3DPage
} from "./displayScene";
import type { DynamicValue } from "@/types/dynamic";

defineOptions({ name: "Display3DEditor" });

type ToolMode = "select" | "translate" | "rotate" | "scale";

interface PaletteModelItem {
  type: string;
  name: string;
  glyph: string;
}

interface Snapshot3D {
  layer: DynamicValue;
  objects: Display3DObject[];
  settings: Display3DSceneSettings;
}

const primitiveItems: PaletteModelItem[] = [
  { type: "box", name: "立方体", glyph: "盒" },
  { type: "sphere", name: "球体", glyph: "球" },
  { type: "cylinder", name: "圆柱体", glyph: "柱" },
  { type: "cone", name: "圆锥体", glyph: "锥" },
  { type: "torus", name: "圆环体", glyph: "环" },
  { type: "plane", name: "平面", glyph: "面" }
];

const industrialItems: PaletteModelItem[] = [
  { type: "pump", name: "水泵", glyph: "泵" },
  { type: "motor", name: "电机", glyph: "电" },
  { type: "tank", name: "储罐", glyph: "罐" },
  { type: "pipe", name: "管道", glyph: "管" },
  { type: "valve", name: "阀门", glyph: "阀" },
  { type: "fan", name: "风机", glyph: "风" },
  { type: "building", name: "建筑", glyph: "楼" },
  { type: "boiler", name: "锅炉", glyph: "炉" },
  { type: "coolingTower", name: "冷却塔", glyph: "塔" },
  { type: "compressor", name: "压缩机", glyph: "压" },
  { type: "conveyor", name: "传送带", glyph: "带" },
  { type: "sensor", name: "传感器", glyph: "感" }
];

const typeColors: Record<string, string> = {
  box: "#4a90d9",
  sphere: "#36cfc9",
  cylinder: "#faad14",
  cone: "#ff7a45",
  torus: "#9254de",
  plane: "#546e7a",
  pump: "#4a90d9",
  motor: "#52c41a",
  tank: "#2f9e8f",
  pipe: "#8fa9c2",
  valve: "#faad14",
  fan: "#36cfc9",
  building: "#6b8e9e",
  boiler: "#ff7a45",
  coolingTower: "#40a9ff",
  compressor: "#9254de",
  conveyor: "#7f9ab5",
  sensor: "#faad14",
  gltf: "#ffffff"
};

const route = useRoute();
const router = useRouter();
const uid = computed(() => String(route.params.uid || ""));

const loading = ref(false);
const saving = ref(false);
const dirty = ref(false);
const saveStatus = ref("");
const modelName = ref("");
const pages = ref<Display3DPage[]>([]);
const currentPageId = ref("");
const selectedObjectId = ref("");
const rightTab = ref<"object" | "scene">("scene");
const toolMode = ref<ToolMode>("translate");
const searchKeyword = ref("");
const undoStack = ref<Snapshot3D[]>([]);
const redoStack = ref<Snapshot3D[]>([]);
const viewportEl = ref<HTMLElement | null>(null);
const canvasEl = ref<HTMLCanvasElement | null>(null);
const importFileInput = ref<HTMLInputElement | null>(null);
const gltfFileInput = ref<HTMLInputElement | null>(null);
const pageDialogInput = ref<HTMLInputElement | null>(null);
const webglError = ref("");
const pageDialog = reactive({
  visible: false,
  mode: "add" as "add" | "rename",
  pageId: "",
  name: ""
});

const currentPage = computed<Display3DPage | null>(() => pages.value.find((page) => page.id === currentPageId.value) || null);
const selectedObject = computed<Display3DObject | null>(() => {
  const page = currentPage.value;
  if (!page || !selectedObjectId.value) return null;
  return page.objects.find((obj) => obj.id === selectedObjectId.value) || null;
});
const pageIndex = computed(() => pages.value.findIndex((page) => page.id === currentPageId.value));
const filteredPaletteItems = computed(() => {
  const keyword = searchKeyword.value.trim().toLowerCase();
  if (!keyword) return [];
  const all = [
    ...primitiveItems.map((item) => ({ ...item, group: "primitive" })),
    ...industrialItems.map((item) => ({ ...item, group: "industrial" }))
  ];
  return all.filter((item) => `${item.name} ${item.type}`.toLowerCase().includes(keyword));
});
const toolModeLabel = computed(() => {
  if (toolMode.value === "select") return "选择模式";
  if (toolMode.value === "translate") return "移动模式";
  if (toolMode.value === "rotate") return "旋转模式";
  return "缩放模式";
});

let scene: THREE.Scene | null = null;
let camera: THREE.PerspectiveCamera | null = null;
let renderer: THREE.WebGLRenderer | null = null;
let controls: OrbitControls | null = null;
let transformControls: TransformControls | null = null;
let objectRoot: THREE.Group | null = null;
let lightsRig: SceneLightRig | null = null;
let environmentGroup: SceneEnvironmentGroup | null = null;
let backgroundTexture: THREE.Texture | null = null;
let selectionHelper: THREE.BoxHelper | null = null;
let animationId = 0;
let resizeObserver: ResizeObserver | null = null;
let raycaster: THREE.Raycaster | null = null;
const pointer = new THREE.Vector2();
const objectNodes = new Map<string, THREE.Group>();
const pointerDown = { x: 0, y: 0, button: 0 };
let dragStartSnapshot: Snapshot3D | null = null;
let dragSnapshotPushed = false;
let transformDragging = false;

function markDirty() {
  dirty.value = true;
  saveStatus.value = "未保存";
}

function round4(value: number): number {
  return Math.round(value * 10000) / 10000;
}

function clampNumber(value: unknown, fallback: number): number {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

function safeColor(value: string): string {
  const text = String(value || "").trim();
  if (/^#[0-9a-f]{6}$/i.test(text)) return text;
  if (/^#[0-9a-f]{3}$/i.test(text)) {
    return `#${text[1]}${text[1]}${text[2]}${text[2]}${text[3]}${text[3]}`;
  }
  return "#4a90d9";
}

function paletteGlyph(type: string): string {
  const all = [...primitiveItems, ...industrialItems];
  return all.find((item) => item.type === type)?.glyph || "3D";
}

function objectGlyph(type: string): string {
  return paletteGlyph(type);
}

function captureSnapshot(): Snapshot3D {
  const page = currentPage.value;
  if (!page) {
    return { layer: default3DLayer(), objects: [], settings: default3DSettings() };
  }
  return {
    layer: deepClone(page.layer),
    objects: deepClone(page.objects),
    settings: deepClone(page.settings)
  };
}

function recordSnapshot(snapshot: Snapshot3D) {
  undoStack.value.push(snapshot);
  if (undoStack.value.length > 60) undoStack.value.shift();
  redoStack.value = [];
}

function pushHistory() {
  recordSnapshot(captureSnapshot());
}

function clearSelectionHelper() {
  if (!selectionHelper) return;
  if (scene) scene.remove(selectionHelper);
  selectionHelper.geometry.dispose();
  const material = selectionHelper.material as THREE.Material | THREE.Material[];
  if (Array.isArray(material)) material.forEach((item) => item.dispose());
  else material.dispose();
  selectionHelper = null;
}

function updateSelectionHelper() {
  clearSelectionHelper();
  if (!scene) return;
  const obj = selectedObject.value;
  const node = obj ? objectNodes.get(obj.id) : null;
  if (!node) return;
  const helper = new THREE.BoxHelper(node, 0x36cfc9);
  const material = helper.material as THREE.LineBasicMaterial;
  material.depthTest = false;
  material.transparent = true;
  helper.renderOrder = 999;
  selectionHelper = helper;
  scene.add(helper);
}

function applyToolMode() {
  const tc = transformControls;
  if (!tc) return;
  const obj = selectedObject.value;
  const node = obj ? objectNodes.get(obj.id) : null;
  if (!node || toolMode.value === "select") {
    tc.detach();
    return;
  }
  tc.setMode(toolMode.value);
  tc.attach(node);
}

function setToolMode(mode: ToolMode) {
  toolMode.value = mode;
  applyToolMode();
}

function selectObject(objectId: string) {
  selectedObjectId.value = objectId || "";
  if (objectId) rightTab.value = "object";
  else if (rightTab.value === "object") rightTab.value = "scene";
  applyToolMode();
  updateSelectionHelper();
}

function onTransformDraggingChanged(event: { value?: unknown }) {
  transformDragging = Boolean(event.value);
  if (controls) controls.enabled = !transformDragging;
  if (transformDragging) {
    dragStartSnapshot = captureSnapshot();
    dragSnapshotPushed = false;
  } else {
    dragStartSnapshot = null;
    dragSnapshotPushed = false;
    if (selectedObject.value) markDirty();
  }
}

function onTransformObjectChange() {
  const obj = selectedObject.value;
  if (!obj) return;
  const node = objectNodes.get(obj.id);
  if (!node) return;
  if (dragStartSnapshot && !dragSnapshotPushed) {
    recordSnapshot(dragStartSnapshot);
    dragSnapshotPushed = true;
  }
  obj.x = round4(node.position.x);
  obj.y = round4(node.position.y);
  obj.z = round4(node.position.z);
  obj.rx = round4(radToDeg(node.rotation.x));
  obj.ry = round4(radToDeg(node.rotation.y));
  obj.rz = round4(radToDeg(node.rotation.z));
  obj.sx = round4(node.scale.x);
  obj.sy = round4(node.scale.y);
  obj.sz = round4(node.scale.z);
  markDirty();
}

function initThree() {
  const canvas = canvasEl.value;
  const container = viewportEl.value;
  if (!canvas || !container) return;
  try {
    scene = new THREE.Scene();
    scene.background = new THREE.Color("#0b1a2b");
    camera = new THREE.PerspectiveCamera(45, 1, 0.1, 4000);
    camera.position.set(34, 16, 42);
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.screenSpacePanning = true;
    controls.minDistance = 1;
    controls.maxDistance = 1500;
    controls.target.set(0, 0, 0);
    controls.update();

    transformControls = new TransformControls(camera, renderer.domElement);
    transformControls.setSize(0.85);
    transformControls.space = "world";
    transformControls.addEventListener("dragging-changed", onTransformDraggingChanged as never);
    transformControls.addEventListener("objectChange", onTransformObjectChange as never);
    const helper = transformControls.getHelper();
    scene.add(helper);
    transformControls.detach();

    objectRoot = new THREE.Group();
    objectRoot.name = "__objects";
    scene.add(objectRoot);

    lightsRig = createSceneLightRig(default3DSettings());
    scene.add(lightsRig.group);

    raycaster = new THREE.Raycaster();
    renderer.domElement.addEventListener("pointerdown", onCanvasPointerDown);
    renderer.domElement.addEventListener("pointerup", onCanvasPointerUp);

    resizeRenderer();
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        resizeRenderer();
      });
      resizeObserver.observe(container);
    }
    animate();
  } catch (error) {
    webglError.value = "当前浏览器无法创建 WebGL 场景，请确认已开启硬件加速";
    message.error("WebGL 初始化失败");
  }
}

function resizeRenderer() {
  const container = viewportEl.value;
  if (!container || !renderer || !camera) return;
  const width = Math.max(1, container.clientWidth);
  const height = Math.max(1, container.clientHeight);
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}

function animate() {
  animationId = requestAnimationFrame(animate);
  if (controls) controls.update();
  if (selectionHelper) selectionHelper.update();
  if (renderer && scene && camera) renderer.render(scene, camera);
}

function refreshEnvironment() {
  if (!scene) return;
  if (environmentGroup) {
    scene.remove(environmentGroup.group);
    disposeEnvironment(environmentGroup);
    environmentGroup = null;
  }
  if (backgroundTexture) {
    backgroundTexture.dispose();
    backgroundTexture = null;
  }
  const settings = currentPage.value?.settings || default3DSettings();
  const background = createSceneBackground(settings);
  if (background.texture) {
    backgroundTexture = background.texture;
    scene.background = backgroundTexture;
  } else {
    scene.background = new THREE.Color(settings.backgroundColor || "#0b1a2b");
  }
  if (lightsRig) updateSceneLightRig(lightsRig, settings);
  environmentGroup = createSceneEnvironment(settings);
  scene.add(environmentGroup.group);
}

function rebuildSceneObjects() {
  if (!objectRoot) return;
  for (const child of [...objectRoot.children]) {
    objectRoot.remove(child);
    disposeObject3D(child);
  }
  objectNodes.clear();
  const page = currentPage.value;
  if (!page) {
    selectedObjectId.value = "";
    clearSelectionHelper();
    applyToolMode();
    return;
  }
  for (const obj of page.objects) {
    const node = createObjectGroup(obj, {
      onGltfLoaded: (group) => {
        if (group.parent !== objectRoot) {
          disposeObject3D(group);
          return;
        }
        if (selectedObjectId.value === obj.id) updateSelectionHelper();
      },
      onGltfError: () => {
        message.error(`外部模型加载失败：${obj.name}`);
      }
    });
    objectRoot.add(node);
    objectNodes.set(obj.id, node);
  }
  if (selectedObjectId.value && !page.objects.some((obj) => obj.id === selectedObjectId.value)) {
    selectedObjectId.value = "";
  }
  if (selectedObjectId.value) rightTab.value = "object";
  applyToolMode();
  updateSelectionHelper();
}

function setCameraView(view: "perspective" | "top" | "front" | "side" | "focus" | "focusObject" | "panorama") {
  if (!camera || !controls) return;
  if (view === "focusObject") {
    const obj = selectedObject.value;
    const node = obj ? objectNodes.get(obj.id) : null;
    if (node && objectRoot) {
      fitCameraToObjects(camera, controls.target, objectRoot, node);
      controls.update();
    }
    return;
  }
  if (view === "focus") {
    if (objectRoot) {
      fitCameraToObjects(camera, controls.target, objectRoot, null);
      controls.update();
    }
    return;
  }
  controls.target.set(0, 2, 0);
  if (view === "top") {
    camera.position.set(0, 60, 0.01);
  } else if (view === "front") {
    camera.position.set(0, 8, 50);
  } else if (view === "side") {
    camera.position.set(50, 8, 0);
  } else {
    camera.position.set(34, 16, 42);
    controls.target.set(0, 0, 0);
  }
  controls.update();
}

function onCanvasPointerDown(event: PointerEvent) {
  pointerDown.x = event.clientX;
  pointerDown.y = event.clientY;
  pointerDown.button = event.button;
}

function onCanvasPointerUp(event: PointerEvent) {
  if (event.button !== 0 || pointerDown.button !== 0) return;
  if (transformDragging) return;
  const distance = Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y);
  if (distance > 5) return;
  if (!camera || !raycaster || !objectRoot || !renderer) return;
  const rect = renderer.domElement.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(objectRoot.children, true);
  for (const hit of hits) {
    let current: THREE.Object3D | null = hit.object;
    while (current && current.parent !== objectRoot) {
      current = current.parent;
    }
    if (current && current.parent === objectRoot && current.userData.objectId) {
      selectObject(String(current.userData.objectId));
      return;
    }
  }
  selectObject("");
}

function uniqueObjectName(baseName: string): string {
  const page = currentPage.value;
  if (!page) return baseName;
  let count = 0;
  for (const obj of page.objects) {
    if (obj.name && obj.name.startsWith(baseName)) count += 1;
  }
  return count ? `${baseName} ${count + 1}` : baseName;
}

function addObjectByType(type: string, baseName?: string) {
  const page = currentPage.value;
  if (!page || !objectRoot) return;
  pushHistory();
  const count = page.objects.length;
  const name = uniqueObjectName(baseName || defaultObjectName(type, count));
  const offsetX = ((count % 5) - 2) * 2.4;
  const offsetZ = Math.floor(count / 5) * 2.4;
  const obj = normalize3DObject(
    {
      id: makeId("obj"),
      type,
      name,
      x: offsetX,
      y: undefined,
      z: offsetZ,
      sx: 1,
      sy: 1,
      sz: 1,
      color: typeColors[type] || "#4a90d9",
      visible: true,
      metalness: 0.25,
      roughness: 0.55,
      opacity: 1
    },
    count
  );
  page.objects.push(obj);
  markDirty();
  const node = createObjectGroup(obj, {
    onGltfLoaded: (group) => {
      if (group.parent !== objectRoot) {
        disposeObject3D(group);
        return;
      }
      if (selectedObjectId.value === obj.id) updateSelectionHelper();
    }
  });
  objectRoot.add(node);
  objectNodes.set(obj.id, node);
  selectObject(obj.id);
}

function deleteObjectById(objectId: string) {
  const page = currentPage.value;
  if (!page || !objectId) return;
  if (!page.objects.some((obj) => obj.id === objectId)) return;
  pushHistory();
  const node = objectNodes.get(objectId);
  if (node && objectRoot) {
    objectRoot.remove(node);
    disposeObject3D(node);
    objectNodes.delete(objectId);
  }
  page.objects = page.objects.filter((obj) => obj.id !== objectId);
  if (selectedObjectId.value === objectId) {
    selectedObjectId.value = "";
    if (rightTab.value === "object") rightTab.value = "scene";
    applyToolMode();
    updateSelectionHelper();
  }
  markDirty();
}

function deleteSelectedObject() {
  const obj = selectedObject.value;
  if (obj) deleteObjectById(obj.id);
}

function duplicateSelectedObject() {
  const page = currentPage.value;
  const source = selectedObject.value;
  if (!page || !source || !objectRoot) return;
  pushHistory();
  const copy = deepClone(source);
  copy.id = makeId("obj");
  copy.name = uniqueObjectName(source.name || defaultObjectName(source.type, page.objects.length));
  copy.x = round4(copy.x + 1.8);
  copy.z = round4(copy.z + 0.8);
  page.objects.push(copy);
  markDirty();
  const node = createObjectGroup(copy, {
    onGltfLoaded: (group) => {
      if (group.parent !== objectRoot) {
        disposeObject3D(group);
        return;
      }
      if (selectedObjectId.value === copy.id) updateSelectionHelper();
    }
  });
  objectRoot.add(node);
  objectNodes.set(copy.id, node);
  selectObject(copy.id);
}

function toggleObjectVisibility(obj: Display3DObject) {
  obj.visible = obj.visible === false;
  syncObjectNode(obj);
  markDirty();
}

function syncObjectNode(obj: Display3DObject) {
  const node = objectNodes.get(obj.id);
  if (!node) return;
  applyObjectTransform(node, obj);
  applyObjectAppearance(node, obj);
  if (selectedObjectId.value === obj.id) updateSelectionHelper();
}

function onSelectedNameInput() {
  const obj = selectedObject.value;
  if (!obj) return;
  const node = objectNodes.get(obj.id);
  if (node) node.name = obj.name;
  const page = currentPage.value;
  if (page && scene) updateSelectionHelper();
  markDirty();
}

function onSelectedVisibleChange(event: Event) {
  const obj = selectedObject.value;
  if (!obj) return;
  const input = event.target as HTMLInputElement;
  obj.visible = input.checked;
  syncObjectNode(obj);
  markDirty();
}

function updateSelectedTransform() {
  const obj = selectedObject.value;
  if (!obj) return;
  obj.x = clampNumber(obj.x, 0);
  obj.y = clampNumber(obj.y, 0);
  obj.z = clampNumber(obj.z, 0);
  obj.rx = clampNumber(obj.rx, 0);
  obj.ry = clampNumber(obj.ry, 0);
  obj.rz = clampNumber(obj.rz, 0);
  const safeScale = (value: number) => {
    const num = clampNumber(value, 1);
    if (Math.abs(num) < 0.01) return num < 0 ? -0.01 : 0.01;
    return num;
  };
  obj.sx = safeScale(obj.sx);
  obj.sy = safeScale(obj.sy);
  obj.sz = safeScale(obj.sz);
  syncObjectNode(obj);
  markDirty();
}

function resetSelectedTransform() {
  const obj = selectedObject.value;
  if (!obj) return;
  pushHistory();
  obj.rx = 0;
  obj.ry = 0;
  obj.rz = 0;
  obj.sx = 1;
  obj.sy = 1;
  obj.sz = 1;
  syncObjectNode(obj);
  markDirty();
}

function updateSelectedAppearance() {
  const obj = selectedObject.value;
  if (!obj) return;
  obj.opacity = clampNumber(obj.opacity, 1);
  obj.metalness = clampNumber(obj.metalness, 0.25);
  obj.roughness = clampNumber(obj.roughness, 0.55);
  syncObjectNode(obj);
  markDirty();
}

function onSelectedColorInput(event: Event) {
  const obj = selectedObject.value;
  if (!obj) return;
  const value = (event.target as HTMLInputElement).value;
  obj.color = value;
  if (obj.isExternalModel || obj.type === "gltf") obj.materialOverridden = true;
  syncObjectNode(obj);
  markDirty();
}

function onSelectedColorTextInput() {
  const obj = selectedObject.value;
  if (!obj) return;
  obj.color = safeColor(obj.color);
  if (obj.isExternalModel || obj.type === "gltf") obj.materialOverridden = true;
  syncObjectNode(obj);
  markDirty();
}

function onSceneSettingsChanged() {
  const page = currentPage.value;
  if (!page) return;
  const settings = page.settings;
  settings.size = Math.max(10, Math.min(2000, clampNumber(settings.size, 260)));
  settings.divisions = Math.max(2, Math.min(240, Math.round(clampNumber(settings.divisions, 100))));
  settings.lightSettings.ambientIntensity = clampNumber(settings.lightSettings.ambientIntensity, 1);
  settings.lightSettings.envIntensity = clampNumber(settings.lightSettings.envIntensity, 1);
  settings.lightSettings.directionalIntensity = clampNumber(settings.lightSettings.directionalIntensity, 0.9);
  page.layer.backColor = settings.backgroundColor;
  refreshEnvironment();
  markDirty();
}

function onPresetSelect(event: Event) {
  const page = currentPage.value;
  if (!page) return;
  const preset = (event.target as HTMLSelectElement).value;
  applyEnvironmentPreset(page.settings, preset);
  onSceneSettingsChanged();
}

function validateScene() {
  const page = currentPage.value;
  if (!page) return;
  const seen = new Set<string>();
  const problems: string[] = [];
  for (const obj of page.objects) {
    if (!obj.id || seen.has(obj.id)) problems.push(`对象 ID 重复：${obj.name || obj.id}`);
    seen.add(obj.id);
    if (![obj.x, obj.y, obj.z, obj.sx, obj.sy, obj.sz].every(Number.isFinite)) problems.push(`对象变换无效：${obj.name}`);
    if ((obj.isExternalModel || obj.type === "gltf") && !obj.modelUrl && !obj.modelPath) problems.push(`外部模型缺少数据：${obj.name}`);
  }
  if (problems.length) {
    message.warning(`发现 ${problems.length} 个问题：${problems[0]}`);
  } else {
    message.success(`场景检查通过：共 ${page.objects.length} 个对象`);
  }
}

function applyDemoTemplate() {
  const page = currentPage.value;
  if (!page) return;
  pushHistory();
  const baseIndex = page.objects.length;
  const templates: Array<Record<string, unknown>> = [
    { type: "tank", name: "原料储罐", x: -5, y: 0, z: -1, sx: 1.2, sy: 1.2, sz: 1.2, color: "#2f9e8f" },
    { type: "pump", name: "进料泵", x: -1.5, y: 0, z: 1.5, sx: 1.1, sy: 1.1, sz: 1.1, color: "#4a90d9" },
    { type: "pipe", name: "进料管道", x: -3.3, y: 0, z: 0.6, sx: 1.4, sy: 1, sz: 1, color: "#8fa9c2" },
    { type: "valve", name: "控制阀", x: 0.4, y: 0, z: 1.5, sx: 1, sy: 1, sz: 1, color: "#faad14" },
    { type: "motor", name: "驱动电机", x: 2.4, y: 0, z: 1.5, sx: 1, sy: 1, sz: 1, color: "#52c41a" },
    { type: "building", name: "控制室", x: 4.8, y: 0, z: -2.2, sx: 1.3, sy: 1.1, sz: 1.3, color: "#6b8e9e" }
  ];
  for (let index = 0; index < templates.length; index += 1) {
    const item = templates[index];
    const obj = normalize3DObject(
      {
        id: makeId("obj"),
        type: item.type,
        name: uniqueObjectName(String(item.name)),
        x: item.x,
        y: item.y,
        z: item.z,
        sx: item.sx,
        sy: item.sy,
        sz: item.sz,
        color: item.color,
        visible: true,
        metalness: 0.3,
        roughness: 0.5,
        opacity: 1
      },
      baseIndex + index
    );
    page.objects.push(obj);
  }
  markDirty();
  rebuildSceneObjects();
  nextTick(() => setCameraView("focus"));
  message.success("示例场景已生成");
}

function resetSelectedTransformValues() {
  resetSelectedTransform();
}

function triggerImport() {
  importFileInput.value?.click();
}

function triggerGltfUpload() {
  gltfFileInput.value?.click();
}

function onGltfFileChange(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files && input.files[0];
  if (!file) return;
  if (file.size > 8 * 1024 * 1024) {
    message.warning("模型文件不能超过 8MB");
    input.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const page = currentPage.value;
    if (!page || !objectRoot) return;
    const dataUrl = String(reader.result || "");
    pushHistory();
    const baseName = file.name.replace(/\.[^.]+$/, "") || "外部模型";
    const obj = normalize3DObject(
      {
        id: makeId("obj"),
        type: "gltf",
        name: uniqueObjectName(baseName),
        x: 0,
        y: 0,
        z: 0,
        sx: 1,
        sy: 1,
        sz: 1,
        color: "#ffffff",
        visible: true,
        modelUrl: dataUrl,
        modelPath: dataUrl,
        modelName: file.name,
        isExternalModel: true,
        materialOverridden: false,
        metalness: 0.25,
        roughness: 0.55,
        opacity: 1
      },
      page.objects.length
    );
    page.objects.push(obj);
    markDirty();
    const node = createObjectGroup(obj, {
      onGltfLoaded: (group) => {
        if (group.parent !== objectRoot) {
          disposeObject3D(group);
          return;
        }
        if (selectedObjectId.value === obj.id) updateSelectionHelper();
      },
      onGltfError: () => {
        message.error(`模型加载失败：${file.name}`);
      }
    });
    objectRoot.add(node);
    objectNodes.set(obj.id, node);
    selectObject(obj.id);
    message.success("模型已导入");
  };
  reader.readAsDataURL(file);
  input.value = "";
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
      components: {
        objects: deepClone(page.objects),
        sceneSettings: deepClone(page.settings)
      }
    };
    const encrypted = String(encryptSm(JSON.stringify(payload)));
    const safeName = (page.name || "scene").replace(/[\\/:*?"<>|]/g, "_");
    downloadText(`${safeName}.fcx3d.json`, encrypted);
    message.success("3D 场景已导出");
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
        payload = JSON.parse(String(decryptSm(text)));
      } catch {
        payload = JSON.parse(text);
      }
      const rootRecord = payload && typeof payload === "object" ? (payload as Record<string, unknown>) : {};
      const source = rootRecord.saveData && typeof rootRecord.saveData === "object" ? (rootRecord.saveData as Record<string, unknown>) : rootRecord;
      const components = source.components && typeof source.components === "object" ? source.components : source;
      const normalized = normalize3DPage({
        Layer: source.layer || rootRecord.layer,
        Components: components,
        PageName: rootRecord.pageName
      });
      const hasObjects = Array.isArray((components as Record<string, unknown>).objects);
      const hasSettings = Boolean((components as Record<string, unknown>).sceneSettings);
      if (!hasObjects && !hasSettings && !source.layer) {
        message.warning("导入文件中没有可用的 3D 场景数据");
        return;
      }
      const page = currentPage.value;
      if (!page) return;
      pushHistory();
      page.layer = normalized.layer;
      page.settings = normalized.settings;
      page.objects = normalized.objects.map((obj, index) => {
        const next = deepClone(obj);
        next.id = makeId("obj");
        next.rx = clampNumber(next.rx, 0);
        next.ry = clampNumber(next.ry, 0);
        next.rz = clampNumber(next.rz, 0);
        return normalize3DObject(next, index);
      });
      selectedObjectId.value = "";
      rightTab.value = "scene";
      markDirty();
      rebuildSceneObjects();
      refreshEnvironment();
      nextTick(() => setCameraView("focus"));
      message.success("3D 场景已导入");
    } catch (error) {
      message.error("导入失败：文件格式不正确或已损坏");
    }
  };
  reader.readAsText(file);
  input.value = "";
}

function restoreSnapshot(snapshot: Snapshot3D) {
  const page = currentPage.value;
  if (!page) return;
  page.layer = deepClone(snapshot.layer);
  page.objects = deepClone(snapshot.objects).map((obj, index) => normalize3DObject(obj, index));
  page.settings = normalize3DSettings(deepClone(snapshot.settings));
  if (selectedObjectId.value && !page.objects.some((obj) => obj.id === selectedObjectId.value)) {
    selectedObjectId.value = "";
    if (rightTab.value === "object") rightTab.value = "scene";
  }
  rebuildSceneObjects();
  refreshEnvironment();
  markDirty();
}

function undo() {
  if (!currentPage.value || !undoStack.value.length) return;
  redoStack.value.push(captureSnapshot());
  const snapshot = undoStack.value.pop() as Snapshot3D;
  restoreSnapshot(snapshot);
}

function redo() {
  if (!currentPage.value || !redoStack.value.length) return;
  undoStack.value.push(captureSnapshot());
  const snapshot = redoStack.value.pop() as Snapshot3D;
  restoreSnapshot(snapshot);
}

function resetHistory() {
  undoStack.value = [];
  redoStack.value = [];
}

async function saveCurrentPage(silent = false): Promise<boolean> {
  const page = currentPage.value;
  if (!page || !uid.value) return false;
  if (saving.value) return false;
  saving.value = true;
  saveStatus.value = "保存中...";
  try {
    page.layer = page.layer && typeof page.layer === "object" ? page.layer : default3DLayer();
    page.layer.backColor = page.settings.backgroundColor;
    if (camera && controls) {
      page.settings.cameraPosition = {
        x: round4(camera.position.x),
        y: round4(camera.position.y),
        z: round4(camera.position.z)
      };
      page.settings.cameraTarget = {
        x: round4(controls.target.x),
        y: round4(controls.target.y),
        z: round4(controls.target.z)
      };
    }
    const response = await displayModelApi.saveDisplayModelLayerData({
      muid: uid.value,
      pageid: page.id,
      pageName: page.name,
      pageType: 2,
      isHome: page.isHome ? 1 : 0,
      saveData: {
        layer: deepClone(page.layer),
        components: {
          objects: deepClone(page.objects),
          sceneSettings: deepClone(page.settings)
        }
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

async function fetchPages(selectId?: string, preserveCurrent = false, fitView = false) {
  const response = await displayModelApi.getDisplayModelLayerData({ muid: uid.value, pageType: 2 });
  const data = response?.data || {};
  const rawList = extractPageList(data);
  const normalized = rawList.map((raw: unknown) => normalize3DPage(raw));
  if (data.model && typeof data.model === "object") {
    const info = data.model as Record<string, unknown>;
    const resolvedName = String(info.name || info.ModelName || "");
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
        layer: default3DLayer(),
        objects: [],
        settings: default3DSettings()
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
  selectedObjectId.value = "";
  rightTab.value = "scene";
  resetHistory();
  dirty.value = false;
  saveStatus.value = "已保存";
  await nextTick();
  rebuildSceneObjects();
  refreshEnvironment();
  if (fitView) {
    setCameraView("panorama");
    if (currentPage.value && currentPage.value.objects.length) setCameraView("focus");
  }
}

async function loadModel() {
  if (!uid.value) {
    message.error("缺少数字孪生应用标识");
    return;
  }
  loading.value = true;
  pages.value = [];
  currentPageId.value = "";
  modelName.value = "";
  selectedObjectId.value = "";
  resetHistory();
  dirty.value = false;
  try {
    await fetchPages(undefined, false, true);
  } catch (error) {
    message.error("加载 3D 场景数据失败");
    if (!pages.value.length) {
      pages.value = [
        {
          id: makeId("page"),
          name: "主页",
          isHome: true,
          isLogin: false,
          sortOrder: 0,
          layer: default3DLayer(),
          objects: [],
          settings: default3DSettings()
        }
      ];
      currentPageId.value = pages.value[0].id;
      await nextTick();
      rebuildSceneObjects();
      refreshEnvironment();
    }
  } finally {
    loading.value = false;
    await nextTick();
    resizeRenderer();
    if (currentPage.value && currentPage.value.objects.length) setCameraView("focus");
    else setCameraView("panorama");
  }
}

async function switchPage(pageId: string) {
  if (pageId === currentPageId.value) return;
  if (dirty.value) await saveCurrentPage(true);
  const target = pages.value.find((page) => page.id === pageId);
  if (!target) return;
  currentPageId.value = pageId;
  selectedObjectId.value = "";
  rightTab.value = "scene";
  resetHistory();
  dirty.value = false;
  saveStatus.value = "已保存";
  rebuildSceneObjects();
  refreshEnvironment();
  if (target.objects.length) setCameraView("focus");
  else setCameraView("panorama");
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

function openRenamePage(page: Display3DPage) {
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
  if (mode === "add") await createPage(name);
  else await renamePage(targetId, name);
}

async function createPage(name: string) {
  if (!uid.value) return;
  if (dirty.value) await saveCurrentPage(true);
  try {
    const response = await displayModelApi.displayModelPageAdd({ muid: uid.value, pageName: name, pageType: 2 });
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
      await fetchPages(createdId, false, true);
    } else {
      const listResponse = await displayModelApi.getDisplayModelLayerData({ muid: uid.value, pageType: 2 });
      const listData = listResponse?.data || {};
      const list = extractPageList(listData).map((raw: unknown) => normalize3DPage(raw));
      const created = list.find((entry: Display3DPage) => !oldIds.has(entry.id));
      await fetchPages(created ? created.id : undefined, false, true);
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
    // 排序请求失败时保留本地顺序，下次保存/刷新会重新校正。
  }
}

async function previewApp() {
  if (dirty.value) {
    const saved = await saveCurrentPage(true);
    if (!saved) return;
  }
  const resolved = router.resolve(`/DisPlay3DRunApp/${uid.value}`);
  window.open(resolved.href, "_blank");
}

function goBack() {
  if (!dirty.value) {
    router.push("/DigitalTwin");
    return;
  }
  confirm({
    title: "返回数字孪生列表",
    content: "当前场景有未保存的修改，确定放弃修改并返回吗？",
    okText: "放弃并返回",
    cancelText: "继续编辑",
    onOk: () => {
      router.push("/DigitalTwin");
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
    duplicateSelectedObject();
    return;
  }
  if (event.key === "Escape") {
    selectObject("");
    return;
  }
  if (event.key === "Delete" || event.key === "Backspace") {
    if (selectedObject.value) {
      event.preventDefault();
      deleteSelectedObject();
    }
    return;
  }
  const key = event.key.toLowerCase();
  if (key === "q") setToolMode("select");
  if (key === "w") setToolMode("translate");
  if (key === "e") setToolMode("rotate");
  if (key === "r") setToolMode("scale");
  if (key === "f") setCameraView("focus");
}

onMounted(() => {
  window.addEventListener("keydown", onKeyDown);
  initThree();
  loadModel();
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeyDown);
  cancelAnimationFrame(animationId);
  resizeObserver?.disconnect();
  resizeObserver = null;
  const dom = renderer?.domElement;
  if (dom) {
    dom.removeEventListener("pointerdown", onCanvasPointerDown);
    dom.removeEventListener("pointerup", onCanvasPointerUp);
  }
  clearSelectionHelper();
  if (objectRoot) {
    for (const child of [...objectRoot.children]) {
      objectRoot.remove(child);
      disposeObject3D(child);
    }
  }
  objectNodes.clear();
  if (environmentGroup) disposeEnvironment(environmentGroup);
  if (backgroundTexture) backgroundTexture.dispose();
  if (transformControls) {
    transformControls.removeEventListener("dragging-changed", onTransformDraggingChanged as never);
    transformControls.removeEventListener("objectChange", onTransformObjectChange as never);
    transformControls.dispose();
  }
  controls?.dispose();
  renderer?.dispose();
  scene = null;
  camera = null;
  renderer = null;
  controls = null;
  transformControls = null;
  objectRoot = null;
  lightsRig = null;
  environmentGroup = null;
  backgroundTexture = null;
  selectionHelper = null;
});

watch(
  () => route.params.uid,
  (next, prev) => {
    if (next && next !== prev) loadModel();
  }
);

defineExpose({ loadModel, saveCurrentPage, setCameraView, addObjectByType });
</script>

<style scoped>
.d3e-root {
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

.d3e-topbar {
  height: 48px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 0 12px;
  background: #101d2d;
  border-bottom: 1px solid #1d3048;
  box-sizing: border-box;
}

.d3e-topbar-left,
.d3e-topbar-center,
.d3e-topbar-right {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.d3e-topbar-center {
  flex: 1;
  justify-content: center;
  overflow: hidden;
}

.d3e-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.d3e-title {
  font-size: 14px;
  font-weight: 600;
  color: #f0f7ff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 170px;
}

.d3e-split {
  width: 1px;
  height: 14px;
  background: #2a4160;
}

.d3e-subtitle {
  color: #7f9ab5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 110px;
}

.d3e-dirty-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #faad14;
  flex-shrink: 0;
}

.d3e-tool-group {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 7px;
  border-left: 1px solid #21354e;
  height: 30px;
}

.d3e-tool-group:first-child {
  border-left: none;
}

.d3e-btn {
  height: 28px;
  padding: 0 9px;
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

.d3e-btn:hover:not(:disabled) {
  background: #1d334d;
  border-color: #3d6a97;
  color: #ffffff;
}

.d3e-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.d3e-btn-primary {
  background: #1677ff;
  border-color: #1677ff;
  color: #ffffff;
}

.d3e-btn-primary:hover:not(:disabled) {
  background: #4096ff;
  border-color: #4096ff;
}

.d3e-btn-danger {
  border-color: #7a2a2a;
  color: #ff9c9c;
  background: #2a1515;
}

.d3e-btn-danger:hover:not(:disabled) {
  background: #3d1d1d;
  border-color: #a13a3a;
  color: #ffc2c2;
}

.d3e-btn-small {
  height: 25px;
  padding: 0 8px;
  font-size: 12px;
}

.d3e-btn-block {
  width: 100%;
}

.d3e-tool-btn {
  height: 26px;
  padding: 0 8px;
  border-radius: 4px;
  border: 1px solid transparent;
  background: transparent;
  color: #8fa9c2;
  font-size: 12px;
  cursor: pointer;
}

.d3e-tool-btn.active {
  background: rgba(54, 207, 201, 0.14);
  border-color: rgba(54, 207, 201, 0.55);
  color: #5cdbd3;
}

.d3e-save-status {
  font-size: 12px;
  color: #8fa9c2;
  white-space: nowrap;
}

.d3e-body {
  flex: 1;
  min-height: 0;
  display: flex;
}

.d3e-left {
  width: 248px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: #101d2d;
  border-right: 1px solid #1d3048;
  min-height: 0;
}

.d3e-panel-title {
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

.d3e-panel-sub {
  font-size: 11px;
  font-weight: 400;
  color: #6f8aa5;
}

.d3e-search-box {
  position: relative;
  padding: 8px 10px;
  flex-shrink: 0;
}

.d3e-search-box .d3e-input {
  padding-right: 26px;
}

.d3e-search-clear {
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

.d3e-input,
.d3e-select,
.d3e-textarea {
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

.d3e-input,
.d3e-select {
  height: 28px;
}

.d3e-select {
  cursor: pointer;
}

.d3e-input:focus,
.d3e-select:focus {
  border-color: #36cfc9;
}

.d3e-left-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 10px 14px;
}

.d3e-left-scroll::-webkit-scrollbar,
.d3e-right-scroll::-webkit-scrollbar {
  width: 6px;
}

.d3e-left-scroll::-webkit-scrollbar-thumb,
.d3e-right-scroll::-webkit-scrollbar-thumb {
  background: #2a4160;
  border-radius: 3px;
}

.d3e-palette-section {
  margin-bottom: 14px;
}

.d3e-section-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 600;
  color: #a9c3db;
  height: 26px;
  margin-bottom: 4px;
}

.d3e-count-badge {
  font-size: 11px;
  font-weight: 400;
  padding: 0 6px;
  height: 17px;
  line-height: 17px;
  border-radius: 9px;
  background: rgba(54, 207, 201, 0.14);
  color: #5cdbd3;
}

.d3e-palette-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.d3e-palette-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 7px 2px;
  border-radius: 5px;
  border: 1px solid #1f344d;
  background: #0d1928;
  color: #b9d2ea;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
  min-height: 62px;
}

.d3e-palette-item:hover {
  border-color: #36cfc9;
  background: #132438;
}

.d3e-palette-glyph {
  width: 30px;
  height: 30px;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  color: #7dd3fc;
  background: rgba(22, 119, 255, 0.16);
  border: 1px solid rgba(54, 207, 201, 0.28);
}

.d3e-palette-glyph.industrial {
  color: #ffd666;
  background: rgba(250, 173, 20, 0.12);
  border-color: rgba(250, 173, 20, 0.3);
}

.d3e-palette-name {
  font-size: 11px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.d3e-empty-tip {
  text-align: center;
  color: #6f8aa5;
  padding: 14px 0;
  font-size: 12px;
  grid-column: 1 / -1;
}

.d3e-hint-text {
  font-size: 11px;
  color: #6f8aa5;
  line-height: 1.5;
  margin-top: 6px;
}

.d3e-hidden-input {
  display: none;
}

.d3e-hierarchy {
  border-top: 1px solid #1c3048;
  padding-top: 10px;
}

.d3e-obj-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.d3e-obj-row {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 6px;
  border-radius: 4px;
  border: 1px solid transparent;
  background: #0d1928;
  cursor: pointer;
  font-size: 12px;
}

.d3e-obj-row:hover {
  border-color: #2d4e70;
}

.d3e-obj-row.active {
  border-color: rgba(54, 207, 201, 0.6);
  background: rgba(54, 207, 201, 0.1);
}

.d3e-obj-row.hidden {
  opacity: 0.5;
}

.d3e-obj-glyph {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  border-radius: 3px;
  background: rgba(22, 119, 255, 0.18);
  color: #7dd3fc;
  font-size: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.d3e-obj-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #c7dcef;
}

.d3e-obj-btn {
  height: 20px;
  padding: 0 5px;
  border-radius: 3px;
  border: 1px solid #2a4160;
  background: #132235;
  color: #8fa9c2;
  font-size: 10px;
  cursor: pointer;
  flex-shrink: 0;
}

.d3e-obj-btn:hover {
  color: #fff;
  border-color: #3d6a97;
}

.d3e-obj-btn.danger:hover {
  color: #ff9c9c;
  border-color: #a13a3a;
}

.d3e-center {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.d3e-stage-area {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.d3e-viewport {
  flex: 1;
  min-height: 0;
  position: relative;
  background: #0a121d;
  overflow: hidden;
}

.d3e-canvas {
  display: block;
  width: 100%;
  height: 100%;
  outline: none;
}

.d3e-webgl-error {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ff9c9c;
  background: #0a121d;
  padding: 24px;
  text-align: center;
}

.d3e-stage-empty {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: rgba(160, 190, 220, 0.7);
  pointer-events: none;
  text-align: center;
  padding: 24px;
}

.d3e-stage-empty-title {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 2px;
  color: rgba(200, 224, 246, 0.8);
}

.d3e-stage-empty-desc {
  font-size: 13px;
  max-width: 420px;
  line-height: 1.6;
}

.d3e-stage-empty .d3e-btn {
  pointer-events: auto;
}

.d3e-overlay-top {
  position: absolute;
  top: 10px;
  left: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  pointer-events: none;
  z-index: 3;
}

.d3e-overlay-badge {
  padding: 2px 8px;
  border-radius: 3px;
  background: rgba(12, 24, 38, 0.85);
  border: 1px solid rgba(54, 207, 201, 0.35);
  color: #5cdbd3;
  font-size: 11px;
}

.d3e-overlay-selected {
  padding: 2px 8px;
  border-radius: 3px;
  background: rgba(12, 24, 38, 0.8);
  color: #c7dcef;
  font-size: 11px;
}

.d3e-overlay-bottom {
  position: absolute;
  left: 12px;
  bottom: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 4px 10px;
  border-radius: 4px;
  background: rgba(8, 16, 26, 0.72);
  color: #7f9ab5;
  font-size: 11px;
  pointer-events: none;
  z-index: 3;
}

.d3e-loading-mask {
  position: absolute;
  inset: 0;
  background: rgba(8, 15, 24, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #9fe8ff;
  z-index: 10;
}

.d3e-spinner {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid rgba(54, 207, 201, 0.25);
  border-top-color: #36cfc9;
  animation: d3e-spin 0.8s linear infinite;
}

@keyframes d3e-spin {
  to {
    transform: rotate(360deg);
  }
}

.d3e-pages-bar {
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

.d3e-pages-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow-x: auto;
  min-width: 0;
  flex: 1;
  height: 100%;
}

.d3e-page-tab {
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

.d3e-page-tab:hover {
  border-color: #2d4e70;
  color: #dbe7f3;
}

.d3e-page-tab.active {
  background: rgba(54, 207, 201, 0.14);
  border-color: rgba(54, 207, 201, 0.55);
  color: #5cdbd3;
}

.d3e-page-home {
  font-size: 10px;
  padding: 0 4px;
  height: 16px;
  line-height: 16px;
  border-radius: 2px;
  background: rgba(250, 173, 20, 0.22);
  color: #ffd666;
}

.d3e-page-name {
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.d3e-page-edit {
  border: none;
  background: transparent;
  color: #7f9ab5;
  font-size: 11px;
  cursor: pointer;
  padding: 0 2px;
}

.d3e-page-edit:hover {
  color: #36cfc9;
}

.d3e-pages-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.d3e-right {
  width: 286px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: #101d2d;
  border-left: 1px solid #1d3048;
  min-height: 0;
}

.d3e-right-tabs {
  display: flex;
  height: 38px;
  flex-shrink: 0;
  border-bottom: 1px solid #1d3048;
}

.d3e-right-tab {
  flex: 1;
  border: none;
  background: transparent;
  color: #8fa9c2;
  font-size: 12px;
  cursor: pointer;
  position: relative;
}

.d3e-right-tab.active {
  color: #5cdbd3;
  font-weight: 600;
}

.d3e-right-tab.active::after {
  content: "";
  position: absolute;
  left: 20%;
  right: 20%;
  bottom: 0;
  height: 2px;
  background: #36cfc9;
  border-radius: 1px;
}

.d3e-right-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 12px 20px;
}

.d3e-section {
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #1b2d42;
}

.d3e-section:last-child {
  border-bottom: none;
}

.d3e-section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 600;
  color: #b9d2ea;
  margin-bottom: 10px;
}

.d3e-type-badge {
  font-size: 11px;
  font-weight: 400;
  color: #5cdbd3;
  background: rgba(54, 207, 201, 0.12);
  padding: 1px 6px;
  border-radius: 3px;
}

.d3e-field {
  margin-bottom: 9px;
}

.d3e-field > label {
  display: block;
  font-size: 11px;
  color: #7f9ab5;
  margin-bottom: 4px;
}

.d3e-field-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.d3e-vector-title {
  font-size: 11px;
  color: #7f9ab5;
  margin: 8px 0 4px;
}

.d3e-vector-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px;
  margin-bottom: 4px;
}

.d3e-vector-grid .d3e-input {
  padding: 0 5px;
  text-align: center;
}

.d3e-color-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.d3e-color-input {
  width: 30px;
  height: 28px;
  padding: 1px;
  border: 1px solid #2a4160;
  border-radius: 4px;
  background: #0b1522;
  cursor: pointer;
  flex-shrink: 0;
}

.d3e-color-input:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.d3e-range {
  width: 100%;
  accent-color: #36cfc9;
  cursor: pointer;
}

.d3e-check-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #b9d2ea;
  margin: 8px 0;
  cursor: pointer;
}

.d3e-check-row input {
  accent-color: #36cfc9;
}

.d3e-quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

.d3e-info-box {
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
  margin-top: 6px;
}

.d3e-modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(3, 8, 14, 0.6);
  z-index: 2100;
  display: flex;
  align-items: center;
  justify-content: center;
}

.d3e-modal {
  width: 340px;
  border-radius: 8px;
  background: #132235;
  border: 1px solid #2a4160;
  box-shadow: 0 16px 50px rgba(0, 0, 0, 0.5);
  padding: 18px;
  box-sizing: border-box;
}

.d3e-modal-title {
  font-size: 14px;
  font-weight: 600;
  color: #f0f7ff;
  margin-bottom: 12px;
}

.d3e-modal-input {
  height: 32px;
  font-size: 13px;
}

.d3e-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 16px;
}
</style>
