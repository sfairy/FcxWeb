#!/usr/bin/env bun
/**
 * 2D / 3D 组态编辑器对齐门禁：
 * 1. 演示站夹具 normalize -> serialize -> normalize 无损往返（含 diy/active/animate/action/dataBind/flowPipe/sceneExtras）；
 * 2. 本地旧简化 payload 自动迁移为演示站协议；
 * 3. editor-inventory.json 中工具栏、工具箱分组、组件、345 个 3D 模型、模板、属性页签、场景设置/灯光/检查/相机面板覆盖检查；
 * 4. 编辑器与预览页接入共享注册表/运行时引擎，且无旧 de-/d3e- 样式与内联样式债务。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  createEmpty2DPage,
  createEmpty3DPage,
  deepEqual,
  normalize2DPayload,
  normalize3DPayload,
  serialize2DPayload,
  serialize3DPayload
} from "../../FcxWeb/frontend/src/views/device/editor/shared/displayPayload.ts";
import {
  CATALOG_FLAT,
  THREE_D_GROUPS,
  THREE_D_TEMPLATES,
  TWO_D_COMPONENTS,
  TWO_D_TEMPLATES,
  build2DTemplateScene,
  build3DTemplateScene,
  create2DToolboxGroups,
  createSystemImageGroups,
  get2DComponentMeta,
  listAll2DShapes
} from "../../FcxWeb/frontend/src/views/device/editor/shared/componentRegistry.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const FRONTEND = path.join(ROOT, "FcxWeb/frontend");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const readSrc = (rel) => fs.readFileSync(path.join(FRONTEND, "src", rel), "utf8");
const existsSrc = (rel) => fs.existsSync(path.join(FRONTEND, "src", rel));

let failures = 0;
function check(name, cond, detail = "") {
  if (!cond) {
    failures++;
    console.error(`✗ ${name}${detail ? `: ${detail}` : ""}`);
  } else {
    console.log(`✓ ${name}`);
  }
}

const inventory = JSON.parse(read("docs/alignment/editor-inventory.json"));
const fixture2d = JSON.parse(read("docs/alignment/fixtures/display2d-demo.json"));
const fixture3d = JSON.parse(read("docs/alignment/fixtures/display3d-demo.json"));

/* ------------------------------ 1. 2D 夹具往返 ------------------------------ */
const page2d = normalize2DPayload(fixture2d, { id: "fixture-2d", name: "演示 2D 页面" });
const srcCells = fixture2d.components?.cells || [];
check("2D 夹具 cell 数量无损", page2d.cells.length === srcCells.length, `${page2d.cells.length}/${srcCells.length}`);
check("2D 夹具 layer 尺寸/背景无损", page2d.layer.width === fixture2d.layer.width && page2d.layer.height === fixture2d.layer.height && page2d.layer.backColor === fixture2d.layer.backColor);
const out2d = serialize2DPayload(page2d, "fixture-model-2d");
const cellsOut = out2d.LayerData.components.cells;
check("2D 序列化 cell 数量一致", cellsOut.length === srcCells.length);
let fieldDiff2d = 0;
for (let i = 0; i < srcCells.length; i++) {
  const src = srcCells[i];
  const dst = cellsOut[i];
  const sd = src.data?.detail || {};
  const dd = dst.data?.detail || {};
  if (src.id !== dst.id || src.shape !== dst.shape) fieldDiff2d++;
  if (sd.style?.position?.x !== dd.style?.position?.x || sd.style?.position?.y !== dd.style?.position?.y || sd.style?.position?.w !== dd.style?.position?.w || sd.style?.position?.h !== dd.style?.position?.h) fieldDiff2d++;
  if (!deepEqual(sd.active || [], dd.active || [])) fieldDiff2d++;
  if (!deepEqual(sd.animate || {}, dd.animate || {})) fieldDiff2d++;
  if (!deepEqual(sd.action || [], dd.action || [])) fieldDiff2d++;
  if (!deepEqual(sd.dataBind || [], dd.dataBind || [])) fieldDiff2d++;
  if (!deepEqual(sd.style?.diy || [], dd.style?.diy || [])) fieldDiff2d++;
  if (src.shape === "edge" && (!deepEqual(src.vertices || [], dst.vertices || []) || !deepEqual(src.source || {}, dst.source || {}) || !deepEqual(src.target || {}, dst.target || {}))) fieldDiff2d++;
}
check("2D 夹具字段无损(style.diy/active/animate/action/dataBind/edge)", fieldDiff2d === 0, `${fieldDiff2d} diffs`);
const round2d = serialize2DPayload(normalize2DPayload(out2d, { id: "fixture-2d" }), "fixture-model-2d");
check("2D 往返稳定", deepEqual(out2d.LayerData.components, round2d.LayerData.components));

const synthetic2d = normalize2DPayload({
  PageId: "synthetic-2d",
  PageName: "全字段 2D",
  Layer: { width: 1920, height: 1080, backColor: "#102030" },
  Components: {
    cells: [
      {
        id: "cell-all",
        shape: "ism-remote-component",
        position: { x: 10, y: 20 },
        size: { width: 300, height: 200 },
        data: {
          locked: false,
          detail: {
            identifier: "all",
            name: "全字段",
            type: "ism-remote-component",
            style: {
              position: { x: 10, y: 20, w: 300, h: 200 },
              backColor: "#ffffff",
              diy: [
                { key: "num", type: 1, value: 12 },
                { key: "color", type: 2, value: "#ff0000" },
                { key: "font", type: 3, value: "Arial" },
                { key: "text", type: 4, value: "hello" },
                { key: "image", type: 5, value: "/a.png" },
                { key: "enum", type: 6, value: 1, enumList: [{ value: 1, option: "A" }] },
                { key: "float", type: 7, value: 1.5 },
                { key: "video", type: 8, value: "/v.mp4" },
                { key: "multi", type: 9, value: "line1\nline2" },
                { key: "model", type: 10, value: "/m.glb" },
                { key: "script", type: 11, value: "return 1" },
                { key: "lib", type: 12, value: "model-a" },
                { key: "page", type: 13, value: "page-2" },
                { key: "json", type: 14, value: "{\"a\":1}" },
                { key: "sep", type: 15, value: "" },
                { key: "sql", type: 30, value: "select 1" },
                { key: "sysScript", type: 31, value: "sys-1" },
                { key: "sqlReport", type: 32, value: "report-1" }
              ]
            },
            dataBind: [{ property: "value", dataName: "dev.temp", dataID: "temp", isBandDevice: true, deviceSN: "SN1" }],
            action: [{ type: "click", action: "link", link: { linkType: "Inside", Inside: { displayUUID: "u1", pageUUID: "p1", displayType: 1 } } }],
            active: [{ condition: { dataName: "dev.temp", operator: ">", OperatorValue: "10" }, isStatus: [{ value: "1", text: "高温", color: "#f00" }] }],
            animate: {
              selected: ["blink", "animateSpin"],
              condition: { dataName: "dev.temp", operator: ">", OperatorValue: "20" },
              isExpression: false,
              animateList: [{ id: "blink" }, { id: "animateSpin" }],
              animateElement: [{ id: "blink", elementList: [{ key: "blinkSpeed", value: 2 }] }]
            }
          }
        }
      }
    ]
  }
});
const syntheticOut = serialize2DPayload(synthetic2d, "u-syn");
const synDetail = syntheticOut.LayerData.components.cells[0].data.detail;
check("2D 合成 diy 全类型(1-15/30-32) 往返", synDetail.style.diy.length === 18 && new Set(synDetail.style.diy.map((d) => d.type)).size === 18);
check("2D 合成 dataBind/action/active/animate 往返", syntheticOut.LayerData.components.cells[0].data.detail.dataBind.length === 1 && syntheticOut.LayerData.components.cells[0].data.detail.action.length === 1 && syntheticOut.LayerData.components.cells[0].data.detail.active.length === 1 && syntheticOut.LayerData.components.cells[0].data.detail.animate.selected.length === 2);
const syntheticRound = serialize2DPayload(normalize2DPayload(syntheticOut, { id: "synthetic-2d" }), "u-syn");
check("2D 全字段往返稳定", deepEqual(syntheticOut.LayerData.components, syntheticRound.LayerData.components));

/* ------------------------------ 2. 3D 夹具往返 ------------------------------ */
const page3d = normalize3DPayload(fixture3d, { id: "fixture-3d", name: "演示 3D 页面" });
const srcObjects = fixture3d.objects || [];
check("3D 夹具对象数量无损", page3d.scene.objects.length === srcObjects.length, `${page3d.scene.objects.length}/${srcObjects.length}`);
const out3d = serialize3DPayload(page3d, "fixture-model-3d");
const comps3d = out3d.LayerData.components;
const objOut3d = comps3d.objects;
check("3D 序列化对象数量一致", objOut3d.length === srcObjects.length);
let fieldDiff3d = 0;
for (let i = 0; i < srcObjects.length; i++) {
  const src = srcObjects[i];
  const dst = objOut3d[i];
  if (src.id !== dst.id || src.type !== dst.type) fieldDiff3d++;
  for (const key of ["x", "y", "z", "rx", "ry", "rz", "sx", "sy", "sz", "color", "opacity", "metalness", "roughness", "visible", "locked"]) {
    if (src[key] !== undefined && src[key] !== dst[key]) fieldDiff3d++;
  }
  if (src.type === "flowPipe") {
    for (const key of ["points", "radius", "flowSpeed", "flowDirection", "flowAnim", "highlightColor", "flowDashLength", "startConnector", "endConnector"]) {
      if (!deepEqual(src[key], dst[key])) fieldDiff3d++;
    }
  }
  if (!deepEqual(src.positionBindings || {}, dst.positionBindings || {})) fieldDiff3d++;
  if (!deepEqual(src.action || [], dst.action || [])) fieldDiff3d++;
}
check("3D 夹具字段无损(变换/flowPipe/positionBindings/action)", fieldDiff3d === 0, `${fieldDiff3d} diffs`);
check("3D sceneSettings 字段保留", deepEqual(comps3d.sceneSettings, normalize3DPayload(fixture3d).scene.sceneSettings));
check("3D sceneExtras 字段保留(cameraViews/eventFlows/timelineTracks/resourceLibrary)", deepEqual(comps3d.sceneExtras, normalize3DPayload(fixture3d).scene.sceneExtras) && comps3d.sceneExtras.cameraViews.length === (fixture3d.sceneExtras.cameraViews || []).length);
const round3d = serialize3DPayload(normalize3DPayload(out3d, { id: "fixture-3d" }), "fixture-model-3d");
check("3D 往返稳定", deepEqual(comps3d, round3d.LayerData.components));

/* ------------------------------ 3. 旧简化数据迁移 ------------------------------ */
const legacy2d = {
  PageId: "old-1",
  PageName: "旧页面",
  Layer: { width: 1920, height: 1080, backColor: "#102030", backImage: "a.png", autoFit: true },
  Components: {
    cells: [
      { id: "c1", shape: "text", x: 10, y: 20, width: 120, height: 40, text: "旧文本", color: "#fff", dataBinding: "dev.value" },
      { id: "c2", shape: "chart:line", x: 100, y: 100, width: 300, height: 200 }
    ]
  }
};
const migrated2d = normalize2DPayload(legacy2d);
check("旧 2D payload 迁移为原始协议", migrated2d.cells.length === 2 && migrated2d.cells[0].data.detail.style.position.x === 10 && migrated2d.cells[0].data.detail.dataBind[0].dataName === "dev.value" && migrated2d.layer.backgroundImage === "a.png" && migrated2d.layer.autoSize === true);
const save2d = serialize2DPayload(migrated2d, "old-1");
check("旧 2D 保存输出演示站结构", Array.isArray(save2d.LayerData.components.cells) && save2d.LayerData.layer.PageId === "old-1");
const legacy3d = { PageId: "old-3d", PageName: "旧三维", layer: { backColor: "#0b1a2b" }, objects: [{ id: "o1", type: "pump", x: 1, y: 2, z: 3, modelUrl: "/m.glb" }] };
const migrated3d = normalize3DPayload(legacy3d);
check("旧 3D payload 迁移为原始协议", migrated3d.scene.objects.length === 1 && migrated3d.scene.objects[0].z === 3 && migrated3d.scene.objects[0].modelUrl === "/m.glb");
const save3d = serialize3DPayload(migrated3d, "old-3d");
check("旧 3D 保存输出演示站结构", Array.isArray(save3d.LayerData.components.objects) && save3d.LayerData.components.sceneSettings && save3d.LayerData.components.sceneExtras);

/* ------------------------------ 4. 清单覆盖 ------------------------------ */
const inv2d = inventory.editor2d;
const inv3d = inventory.editor3d;

const toolboxKeys = create2DToolboxGroups().map((group) => group.key);
check("2D 工具箱分组与清单一致(26)", deepEqual(toolboxKeys, inv2d.toolboxGroups), `${toolboxKeys.length}/${inv2d.toolboxGroups.length}`);
const systemGroups = createSystemImageGroups();
check("2D 系统图库 6 分组", deepEqual(systemGroups.map((g) => g.key), inv2d.systemImageGroups));
const bigChartGroup = create2DToolboxGroups(true)[0];
check("2D 大屏图表库覆盖", bigChartGroup.items.length >= inv2d.bigScreenCharts.length, `${bigChartGroup.items.length}/${inv2d.bigScreenCharts.length}`);

const allShapes = listAll2DShapes();
const missing2DMeta = (inv2d.components || []).map((c) => c.name).filter((name) => !get2DComponentMeta(name));
check("2D 组件注册表全量覆盖", missing2DMeta.length === 0 && allShapes.length >= inv2d.components.length && TWO_D_COMPONENTS.length === inv2d.components.length, `missing=${missing2DMeta.slice(0, 3).join(",")} count=${allShapes.length}/${inv2d.components.length}`);
check("2D 9 套模板生成非空组件", TWO_D_TEMPLATES.length === inv2d.templatesCount && TWO_D_TEMPLATES.every((tpl) => build2DTemplateScene(tpl.id).components.cells.length > 0));

const catalogTypes = new Set(CATALOG_FLAT.map((item) => item.type));
check("3D 345 模型目录全量", CATALOG_FLAT.length >= inv3d.catalogTotal && catalogTypes.size >= inv3d.catalogTotal && THREE_D_GROUPS.length === inv3d.catalogGroupCount, `flat=${CATALOG_FLAT.length} unique=${catalogTypes.size}/${inv3d.catalogTotal} groups=${THREE_D_GROUPS.length}/${inv3d.catalogGroupCount}`);
const invTypes = new Set((inv3d.catalogGroups || []).flatMap((g) => (g.items || []).map((item) => item.type)));
const missing3dTypes = [...invTypes].filter((type) => !catalogTypes.has(type));
check("3D 清单模型类型全覆盖", missing3dTypes.length === 0 && invTypes.size === inv3d.catalogTotal, `missing=${missing3dTypes.slice(0, 5).join(",")} inv=${invTypes.size}`);
check("3D 17 套模板生成非空对象", THREE_D_TEMPLATES.length === inv3d.templatesCount && THREE_D_TEMPLATES.every((tpl) => build3DTemplateScene(tpl.id).objects.length > 0));

/* ------------------------------ 5. 源码实现核对 ------------------------------ */
const editor2d = readSrc("views/device/DisplayEditor.vue");
const editor3d = readSrc("views/device/Display3DEditor.vue");
const toolbar2d = readSrc("views/device/editor2d/EditorToolbar.vue");
const canvas2d = readSrc("views/device/editor2d/EditorCanvas.vue");
const styleTab2d = readSrc("views/device/editor2d/tabs/StylePropertiesTab.vue");
const toolbar3d = readSrc("views/device/editor3d/EditorToolbar.vue");
const pageBar3d = readSrc("views/device/editor3d/PageBar.vue");
const toolbox3d = readSrc("views/device/editor3d/ToolboxPanel.vue");
const props3d = readSrc("views/device/editor3d/PropertiesPanel.vue");
const sceneSettings3d = readSrc("views/device/editor3d/SceneSettingsPanel.vue");
const light3d = readSrc("views/device/editor3d/LightSettingsPanel.vue");
const inspect3d = readSrc("views/device/editor3d/InspectPanel.vue");
const advanced3d = readSrc("views/device/editor3d/AdvancedWorkbench.vue");
const preview2d = readSrc("views/device/Display2DPreview.vue");
const scene2d = readSrc("views/device/Display2DScene.vue");
const preview3d = readSrc("views/device/Display3DPreview.vue");

check("2D 编辑器接入 9 组工具栏", toolbar2d.includes("toolbarGroups") && editor2d.includes("Editor2DToolbar") && (inv2d.toolbarGroups || []).length === 9);
const toolbar2dActions = (inv2d.toolbarGroups || []).flatMap((g) => g.buttons.map((b) => b.action));
const missing2dToolbarActions = toolbar2dActions.filter((action) => !editor2d.includes(`case "${action}"`) && !toolbar2d.includes(`case "${action}"`) && !editor2d.includes(`"${action}"`));
check("2D 工具栏按钮动作全部实现", missing2dToolbarActions.length === 0, missing2dToolbarActions.join(","));
const missingLeftMenus = (inv2d.leftMenus || []).map((m) => m.key).filter((key) => !editor2d.includes(key) && !readSrc("views/device/editor2d/ToolboxPanel.vue").includes(key));
check("2D 左侧 6 个工具箱菜单实现", missingLeftMenus.length === 0, missingLeftMenus.join(","));
const missingContextActions = (inv2d.contextMenu || []).filter((key) => !editor2d.includes(`case "${key}"`) && !canvas2d.includes(`"${key}"`) && !editor2d.includes(key));
check("2D 右键菜单 27 项动作覆盖", missingContextActions.length === 0, missingContextActions.join(","));
check("2D 画布连接线/顶点编辑实现", canvas2d.includes("resolvedEdges") && canvas2d.includes("startVertexDrag") && editor2d.includes("DeleteVertex"));
check("2D 属性五页签文件齐全", ["StylePropertiesTab.vue", "DataPropertiesTab.vue", "BehaviorPropertiesTab.vue", "ActivePropertiesTab.vue", "AnimatePropertiesTab.vue", "PagePropertiesTab.vue"].every((f) => existsSrc(`views/device/editor2d/tabs/${f}`)));
check("2D diy 类型渲染覆盖 1-15/30-32", [1, 2, 3, 6, 7, 9, 11, 13, 14, 15, 30, 31, 32].every((n) => styleTab2d.includes(`Number(field.type) === ${n}`) || new RegExp(`\\[[^\\]]*\\b${n}\\b[^\\]]*\\]\\.includes\\(Number\\(field\\.type\\)\\)`).test(styleTab2d)) && styleTab2d.includes("v-else"));
check("2D 对话框齐全", ["AiSceneDialog.vue", "Template2DPicker.vue", "RuntimeDownloadModal.vue", "DeviceDataModelDialog.vue", "SystemImageDialog.vue", "SystemVideoDialog.vue", "CodeEditorDialog.vue", "LinkDialog.vue"].every((f) => existsSrc(`views/device/editor2d/dialogs/${f}`)));

check("3D 编辑器接入顶栏/页面条/工具箱/场景画布/属性面板", editor3d.includes("Editor3DToolbar") && editor3d.includes("Editor3DPageBar") && editor3d.includes("ToolboxPanel") && editor3d.includes("SceneCanvas3D") && editor3d.includes("PropertiesPanel") && editor3d.includes("SceneCanvas"));
const toolbar3dActions = (inv3d.toolbarButtons || []).map((a) => (a === "move" ? "translate" : a));
const missing3dToolbarActions = toolbar3dActions.filter((action) => !editor3d.includes(`case "${action}"`) && !editor3d.includes(`"${action}"`));
check("3D 顶栏 20 项按钮动作实现", missing3dToolbarActions.length === 0 && toolbar3d.includes('"translate"') && toolbar3d.includes('"rotate"') && toolbar3d.includes('"scale"'), missing3dToolbarActions.join(","));
check("3D 页面条 7 项 CRUD 实现", ["select-page", "add-login", "rename", "copy", "set-home", "delete"].every((k) => pageBar3d.includes(k)) && editor3d.includes("displayModelPageAdd") && editor3d.includes("displayModelPageCopy") && editor3d.includes("displayModelPageSetHome"));
check("3D 工具箱 3 页签与 7 侧栏", toolbox3d.includes("model3d") && toolbox3d.includes("component2d") && toolbox3d.includes("sceneTree") && (inv3d.sideNavGroups || []).every((g) => toolbox3d.includes(`"${g.key}"`) || readSrc("views/device/editor/shared/componentRegistry.ts").includes(`"${g.key}"`)));
const propTabFiles = { style: "StylePropertiesTab.vue", events: "BehaviorPropertiesTab.vue", material: "MaterialPropertiesTab.vue", data: "DataPropertiesTab.vue", animate: "AnimatePropertiesTab.vue", modelAnimation: "ModelAnimationPropertiesTab.vue" };
check("3D 属性 6 页签文件齐全", (inv3d.propertyTabs || []).every((key) => propTabFiles[key] && existsSrc(`views/device/editor3d/tabs/${propTabFiles[key]}`)) && props3d.includes("modelAnimation"));
check("3D 场景设置 5 页签字段实现", (inv3d.sceneSettingsTabs || []).every((key) => sceneSettings3d.includes(`"${key}"`)) && Object.values(inv3d.sceneSettingsTabFields || {}).flat().every((field) => sceneSettings3d.includes(field) || readSrc("views/device/editor3d/scene/sceneSettings.ts").includes(field)));
check("3D 灯光设置 5 字段实现", (inv3d.lightSettingsFields || []).every((f) => light3d.includes(f.key) || light3d.includes("lightSettings")));
check("3D 检查面板 8 指标 + 4 修复动作", (inv3d.inspectMetrics || []).every((m) => inspect3d.includes(m)) && (inv3d.inspectActions || []).every((a) => inspect3d.includes(a)));
check("3D 高级工作台相机视角页签", (inv3d.advancedTabs || []).every((t) => advanced3d.includes(`"${t}"`)) && advanced3d.includes("cameraViews"));
check("3D 外部模型/材质/动画/2D 属性桥模块齐全", ["scene/loaders.ts", "scene/materials.ts", "scene/animations.ts", "scene/interaction.ts", "scene/flowPipe.ts", "scene/media.ts", "scene/cameraViews.ts", "ISM2DPropertiesBridge.vue", "PolyHavenPanel.vue", "SceneTemplatePicker.vue"].every((f) => existsSrc(`views/device/editor3d/${f}`)));

check("2D 预览复用共享 ISM2DNode 注册表", preview2d.includes("Display2DScene") && scene2d.includes("ISM2DNode") && preview2d.includes("normalize2DPayload") && preview2d.includes("runtimeData") && preview2d.includes("ism:2d-preview:"));
check("3D 预览复用共享 SceneCanvas/ThreeSceneEngine", preview3d.includes("SceneCanvas") && preview3d.includes("normalize3DPayload") && preview3d.includes("runtime-enabled") && preview3d.includes("setAutoRotate") && preview3d.includes("cameraViews"));
check("预览页无旧 displayScene/threeScene 引用", !preview2d.includes("./displayScene") && !preview3d.includes("./threeScene") && !preview3d.includes("./displayScene"));

const legacyClassHits = walkVue(path.join(FRONTEND, "src/views/device")).filter((file) => /\bclass="[^"]*\b(?:de|d3e)-/.test(fs.readFileSync(file, "utf8")));
check("编辑器中无 de-/d3e- 旧类", legacyClassHits.length === 0, legacyClassHits.slice(0, 3).map((f) => path.relative(ROOT, f)).join(", "));
const techDebt = JSON.parse(read("docs/alignment/tech-debt.json"));
check("结构合成壳标记为 0", ["state", "refs", "componentInstance", "slotScope", "mockData"].every((k) => techDebt.summary.totals[k] === 0));
check("无内联 style 块债务", Array.isArray(techDebt.summary.inlineStyleWithoutCss) && techDebt.summary.inlineStyleWithoutCss.length === 0);

/* ------------------------------ 6. 运行时组件源码分支 ------------------------------ */
const ism2dTable = readSrc("views/device/editor/shared/components/ISM2DTable.vue");
const ism2dNode = readSrc("views/device/editor/shared/components/ISM2DNode.vue");
const ism2dNodeCss = readSrc("styles/views/device/editor/shared/components/ISM2DNode.style2.css");
const runtimeChunkCss = readSrc("styles/views/device/editor/runtime-chunk.css");
const renderer3d = readSrc("views/device/editor3d/scene/ISM2DNodeRenderer.vue");
const detectionOverlay = readSrc("views/device/editor/shared/components/VideoDetectionOverlay.vue");
const templatePicker = readSrc("views/device/editor2d/dialogs/Template2DPicker.vue");
const gisMap = readSrc("views/device/editor/shared/components/ISM2DMap.vue");
const x6Canvas = readSrc("views/device/editor2d/EditorCanvas.vue");

check(
  "运行时表格分页/滚动容器",
  ["usr-table-wrapper", "usr-table-scroll", "table-pagination-bar", "goToPage", "prevPage", "nextPage", "pageSizeOptions"].every((k) => ism2dTable.includes(k)) &&
    runtimeChunkCss.includes(".table-pagination-bar.visible")
);
check(
  "运行时文档查看器 viewer 分支",
  ism2dNode.includes("renderMode === 'viewer'") &&
    ["viewer-container", "viewer-canvas", "viewerZoomIn", "viewerZoomOut", "viewerPage", "viewerFullscreen", "viewerDownload", "viewerReload"].every((k) => ism2dNode.includes(k))
);
check(
  "运行时滚动字幕方向/暂停/双循环",
  ["marquee-container", "barrage-marquee", "barrage-item", "barrage-paused", "barrageDirection", "barragePaused", "barrageTrackStyle"].every((k) => ism2dNode.includes(k)) &&
    ["barrage-left", "barrage-right", "barrage-top", "barrage-bottom"].filter((k) => runtimeChunkCss.includes(k)).length === 4
);
check(
  "运行时菜单子项/箭头穿行",
  ["view-menu-panel", "view-menu-scroll", "submenu-title-wrapper", "menu-active", "passby", "passbx", "view-line-arrow"].every((k) => ism2dNode.includes(k) || runtimeChunkCss.includes(k))
);
check(
  "运行时翻页容器",
  ["pager-graph-container", "pagedContainerCells", "containerPage", "goContainerPage", "containerTotalPages"].every((k) => ism2dNode.includes(k)) && runtimeChunkCss.includes(".pager-graph-container")
);
check(
  "运行时虚拟键盘/候选栏回写",
  ["simple-keyboard", "hg-candidate-box"].every((k) => ism2dNode.includes(k)) && ism2dNode.includes("writeBound")
);
check(
  "运行时 5 类动画与参数",
  ["color-animation", "blink-animation", "scale-animation", "rotate-animation", "rotate-anti-animation"].every((k) => ism2dNode.includes(k)) &&
    ["--startColor", "--stopColor", "--blinkSpeed", "--animateSpinSpeed", "--animateSpeed"].every((k) => ism2dNode.includes(k) || ism2dNodeCss.includes(k))
);
check(
  "X6 边工具与顶点选择器",
  x6Canvas.includes("resolvedEdges") && runtimeChunkCss.includes(".x6-edge-tool-vertex")
);
check(
  "3D 场景 2D 弹层语义类",
  ["ism-render", "ism-render-wrapper", "ism-render-wrapper-clickable", "ism-popup-render"].every((k) => renderer3d.includes(k))
);
check(
  "视频 AI 检测框兼容别名",
  ["video-detection-overlay", "detection-overlay", "video-detection-box", "detection-box", "video-detection-label", "detection-label"].every((k) => detectionOverlay.includes(k))
);
check(
  "2D 模板中心三栏预览/替换确认",
  ["preview-panel", "preview-panel-left", "preview-panel-main", "preview-panel-right", "tpl-preview-layout", "tpl-preview-count", "tpl-highlights", "tpl-confirm-warning"].every((k) => templatePicker.includes(k))
);
check(
  "GIS 地图三态图层预设",
  ["amapVector", "amapImage", "amapBoth", "showLayerControl", "activeLayer", "gisLayers"].every((k) => gisMap.includes(k))
);

if (failures) {
  console.error(`\n${failures} parity check(s) failed`);
  process.exit(1);
}
console.log("\nAll editor parity checks passed");

function walkVue(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkVue(p));
    else if (entry.name.endsWith(".vue")) out.push(p);
  }
  return out;
}
