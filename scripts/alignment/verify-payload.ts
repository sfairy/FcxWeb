/**
 * 数据协议往返校验：用演示站夹具验证 normalize/serialize 的字段完整性，
 * 以及本地旧简化 2D/3D 数据的迁移结果。运行：bun scripts/alignment/verify-payload.ts
 */
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  createEmpty2DPage,
  createEmpty3DPage,
  deepEqual,
  normalize2DPayload,
  normalize3DPayload,
  serialize2DPayload,
  serialize3DPayload
} from "../../FcxWeb/frontend/src/views/device/editor/shared/displayPayload";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const fixture2d = JSON.parse(readFileSync(resolve(root, "docs/alignment/fixtures/display2d-demo.json"), "utf8"));
const fixture3d = JSON.parse(readFileSync(resolve(root, "docs/alignment/fixtures/display3d-demo.json"), "utf8"));

let failures = 0;
function check(name: string, cond: boolean, detail = "") {
  if (!cond) {
    failures++;
    console.error(`✗ ${name}${detail ? `: ${detail}` : ""}`);
  } else {
    console.log(`✓ ${name}`);
  }
}

// ---------- 2D round trip ----------
const page2d = normalize2DPayload(fixture2d, { id: "fixture-2d", name: "演示 2D 页面" });
check("2D layer size parsed", page2d.layer.width > 0 && page2d.layer.height > 0);
const srcCells: any[] = fixture2d.components?.cells || [];
check("2D cell count preserved", page2d.cells.length === srcCells.length, `${page2d.cells.length} vs ${srcCells.length}`);
const out2d = serialize2DPayload(page2d, "model-x");
const cellsOut: any[] = out2d.LayerData.components.cells;
check("2D serialized cell count", cellsOut.length === srcCells.length);
let styleDiff = 0;
let propDiff = 0;
for (let i = 0; i < srcCells.length; i++) {
  const src = srcCells[i];
  const dst = cellsOut[i];
  if (src.shape !== dst.shape) propDiff++;
  if (src.data?.detail?.style?.position?.x !== dst.data?.detail?.style?.position?.x) styleDiff++;
  if (src.data?.detail?.style?.position?.w !== dst.data?.detail?.style?.position?.w) styleDiff++;
}
check("2D shape parity", propDiff === 0, `${propDiff} diffs`);
check("2D position parity", styleDiff === 0, `${styleDiff} diffs`);
// serialize -> normalize -> serialize 稳定
const round2d = serialize2DPayload(normalize2DPayload(out2d, { id: "fixture-2d" }), "model-x");
check("2D round-trip stable", deepEqual(out2d.LayerData.components, round2d.LayerData.components));

// ---------- 3D round trip ----------
const page3d = normalize3DPayload(fixture3d, { id: "fixture-3d", name: "演示 3D 页面" });
const srcObjects: any[] = fixture3d.objects || [];
check("3D object count preserved", page3d.scene.objects.length === srcObjects.length, `${page3d.scene.objects.length} vs ${srcObjects.length}`);
const out3d = serialize3DPayload(page3d, "model-y");
const objOut: any[] = out3d.LayerData.components.objects;
check("3D serialized object count", objOut.length === srcObjects.length);
let typeMismatch = 0;
for (let i = 0; i < srcObjects.length; i++) {
  if (srcObjects[i].type !== objOut[i].type) typeMismatch++;
}
check("3D object type parity", typeMismatch === 0, `${typeMismatch} diffs`);
const round3d = serialize3DPayload(normalize3DPayload(out3d, { id: "fixture-3d" }), "model-y");
check("3D round-trip stable", deepEqual(out3d.LayerData.components, round3d.LayerData.components));

// ---------- 旧简化数据迁移 ----------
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
check("legacy 2D cells migrated", migrated2d.cells.length === 2 && migrated2d.cells[0].data.detail.style.position.x === 10);
check("legacy 2D binding migrated", migrated2d.cells[0].data.detail.dataBind.length === 1 && migrated2d.cells[0].data.detail.dataBind[0].dataName === "dev.value");
check("legacy 2D layer mapped", migrated2d.layer.backgroundImage === "a.png" && migrated2d.layer.autoSize === true);
check("empty 2D page serialize", serialize2DPayload(createEmpty2DPage("p1")).LayerData.components.cells.length === 0);

const legacy3d = {
  PageId: "old-3d",
  PageName: "旧三维",
  layer: { backColor: "#0b1a2b" },
  objects: [{ id: "o1", type: "pump", x: 1, y: 2, z: 3, modelUrl: "/m.glb" }]
};
const migrated3d = normalize3DPayload(legacy3d);
check("legacy 3D object migrated", migrated3d.scene.objects.length === 1 && migrated3d.scene.objects[0].z === 3);
check("legacy 3D model url mapped", migrated3d.scene.objects[0].modelUrl === "/m.glb");
check("empty 3D page serialize", serialize3DPayload(createEmpty3DPage("p1")).LayerData.components.objects.length === 0);

if (failures) {
  console.error(`\n${failures} check(s) failed`);
  process.exit(1);
}
console.log("\nAll payload checks passed");
