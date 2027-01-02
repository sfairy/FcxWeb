import fs from "node:fs";
import path from "node:path";

const root = path.resolve("src/views");
const wrappers = [
  "auth/AuthPage.vue",
  "device/AmisEditor.vue",
  "device/DataPush.vue",
  "device/DeviceModel.vue",
  "ops/FlowHelp.vue",
  "ops/Journal.vue",
  "ops/MaintenanceDeviceArchive.vue",
  "ops/MaintenanceMyWorkOrder.vue",
  "ops/MaintenancePlan.vue",
  "ops/MaintenanceRepair.vue",
  "ops/MaintenanceWorkOrder.vue",
  "protocol/Iec104ModelData.vue",
  "protocol/Network.vue",
  "reporting/Reporting.vue",
  "system/Application.vue",
  "system/Setting.vue",
  "video/VideoManager.vue",
  "ops/Error500.vue",
  "ops/Error403.vue",
  "ops/Error404.vue",
];

function parseSfc(text) {
  const template = text.match(/<template>[\s\S]*?<\/template>/)?.[0] ?? "";
  const script = text.match(/<script setup lang="ts">[\s\S]*?<\/script>/)?.[0] ?? "";
  const rest = text.slice((text.indexOf("</script>") ?? text.length) + "</script>".length);
  return { template, script, rest };
}

for (const rel of wrappers) {
  const file = path.join(root, rel);
  const original = fs.readFileSync(file, "utf8");
  const { template, script, rest } = parseSfc(original);
  const name = script.match(/defineOptions\(\{\s*name:\s*"([^"]+)"/)?.[1] ?? "View";

  const imports = [];
  for (const match of script.matchAll(/import\s+(\w+)\s+from\s+"([^"]+\.vue)"/g)) {
    imports.push({ identifier: match[1], source: match[2] });
  }
  for (const match of script.matchAll(/const\s+(\w+)\s*=\s*(\w+);/g)) {
    const [, alias, target] = match;
    const imp = imports.find((item) => item.identifier === target);
    if (imp && alias !== target) imp.identifier = alias;
  }

  const lines = ['<script setup lang="ts">'];
  if (rel === "ops/Error403.vue" || rel === "ops/Error404.vue") {
    lines.push('import { computed } from "vue";');
    lines.push('import { useSettingStore } from "@/stores/setting";');
    lines.push(...imports.map((item) => `import ${item.identifier} from "${item.source}";`));
    lines.push(`defineOptions({ name: "${name}" });`);
    lines.push("const settingStore = useSettingStore();");
    lines.push('const minHeight = computed(() => (settingStore.pageMinHeight ? `${settingStore.pageMinHeight}px` : "100vh"));');
  } else {
    lines.push(...imports.map((item) => `import ${item.identifier} from "${item.source}";`));
    lines.push(`defineOptions({ name: "${name}" });`);
  }
  lines.push("</script>");
  const next = `${template}\n\n${lines.join("\n")}\n${rest}`;
  fs.writeFileSync(file, next);
  console.log("cleaned", rel);
}
