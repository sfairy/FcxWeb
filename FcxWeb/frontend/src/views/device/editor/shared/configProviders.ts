/**
 * 2D / 3D 编辑器公共配置提供者：
 * - AntD 组件按需注册（编辑器内部模板直接使用 ant-design-vue 组件，同时也暴露按名称解析能力）；
 * - 托管自定义 Vue 组件注册表（在线/本地扩展 WebComponent 时可动态注入）；
 * - 字典、字体、颜色、图表主题等全局配置。
 */
import type { App, Component } from "vue";
import { getCurrentInstance } from "vue";
import {
  AutoComplete,
  Button,
  Checkbox,
  Col,
  Collapse,
  DatePicker,
  Divider,
  Drawer,
  Dropdown,
  Empty,
  Form,
  Image,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Radio,
  Row,
  Segmented,
  Select,
  Slider,
  Space,
  Spin,
  Switch,
  Table,
  Tabs,
  Tag,
  Textarea,
  Tooltip,
  Tree,
  TreeSelect,
  Upload
} from "ant-design-vue";
import { FONTS_2D, FONT_3D_OPTIONS, getChartThemeList } from "./componentRegistry";
import type { AnyRec } from "./legacyTypes";

export const ANTD_COMPONENTS: Record<string, Component> = {
  AButton: Button,
  AInput: Input,
  AInputNumber: InputNumber,
  ATextarea: Textarea,
  AutoComplete,
  ASelect: Select,
  ATreeSelect: TreeSelect,
  ATree: Tree,
  ATabs: Tabs,
  ACollapse: Collapse,
  ACollapsePanel: Collapse.Panel,
  ATooltip: Tooltip,
  ADrawer: Drawer,
  AModal: Modal,
  APopconfirm: Popconfirm,
  AUpload: Upload,
  ATable: Table,
  ATag: Tag,
  AForm: Form,
  AFormItem: Form.Item,
  AInputGroup: Input.Group,
  ARow: Row,
  ACol: Col,
  ACheckbox: Checkbox,
  ACheckboxGroup: Checkbox.Group,
  ARadio: Radio,
  ARadioGroup: Radio.Group,
  ASwitch: Switch,
  ASlider: Slider,
  ADatePicker: DatePicker,
  ADropdown: Dropdown,
  ASpace: Space,
  ASpin: Spin,
  ADivider: Divider,
  ASegmented: Segmented,
  AEmpty: Empty,
  AImage: Image
};

const managedComponents = new Map<string, Component>();

/** 注册托管 Vue 组件（替代原版 moduleRegistrar）。 */
export function registerManagedVueComponent(name: string, component: Component): void {
  if (!name || !component) return;
  managedComponents.set(name, component);
}

export function getManagedVueComponent(name: string): Component | undefined {
  return managedComponents.get(name);
}

export function resolveManagedComponent(name: string): Component | undefined {
  return managedComponents.get(name) || ANTD_COMPONENTS[name];
}

export function listManagedComponents(): string[] {
  return [...managedComponents.keys()];
}

/**
 * 确保 AntD 组件已注册到当前设计器 app（全局已安装 Antd 时幂等跳过）。
 */
export function ensureAntdComponents(app?: App | null): App | null {
  const target = app || getCurrentInstance()?.appContext?.app || null;
  if (!target) return null;
  Object.entries(ANTD_COMPONENTS).forEach(([name, component]) => {
    if (!target.component(name)) {
      target.component(name, component as any);
    }
  });
  return target;
}

/* ------------------------------ 公共配置项 ------------------------------ */

export const EDITOR_FONT_OPTIONS = Array.from(new Set([...FONTS_2D, ...FONT_3D_OPTIONS, "Microsoft YaHei", "PingFang SC", "Arial", "SimHei"]));

export const EDITOR_COLOR_PRESETS = [
  "#ffffff",
  "#000000",
  "#13c2c2",
  "#1677ff",
  "#1890ff",
  "#52c41a",
  "#faad14",
  "#fa8c16",
  "#f5222d",
  "#ff4d4f",
  "#9254de",
  "#eb2f96",
  "#2f54eb",
  "#d9f4ff",
  "transparent"
];

export const EDITOR_CHART_THEMES = getChartThemeList();

export const EDITOR_OPERATORS = [
  { value: "==", label: "等于 (==)" },
  { value: "!=", label: "不等于 (!=)" },
  { value: ">", label: "大于 (>)" },
  { value: ">=", label: "大于等于 (>=)" },
  { value: "<", label: "小于 (<)" },
  { value: "<=", label: "小于等于 (<=)" },
  { value: "<>", label: "区间内 (<>)" },
  { value: "<!>", label: "区间外 (<!>)" }
];

export const EDITOR_TEXT_ALIGNS = [
  { value: "left", label: "左对齐", icon: "align-left" },
  { value: "center", label: "居中", icon: "align-center" },
  { value: "right", label: "右对齐", icon: "align-right" },
  { value: "justify", label: "两端对齐", icon: "align-justify" }
];

export const EDITOR_BORDER_STYLES = [
  { value: "solid", label: "实线" },
  { value: "dashed", label: "虚线" },
  { value: "dotted", label: "点线" },
  { value: "double", label: "双线" },
  { value: "none", label: "无" }
];

export const EDITOR_BLINK_SPEEDS = [
  { value: 0.5, label: "慢" },
  { value: 1, label: "中" },
  { value: 2, label: "快" },
  { value: 4, label: "极快" }
];

export const EDITOR_ANIMATION_EFFECTS = [
  { id: "Forbidden", name: "component.public.Forbidden", label: "禁用动画" },
  { id: "blink", name: "component.public.animateBlink", label: "闪烁" },
  { id: "Zoom", name: "component.public.Zoom", label: "缩放" },
  { id: "animateSpin", name: "component.public.animateSpin", label: "旋转" },
  { id: "millcolorGrad", name: "component.public.millcolorGrad", label: "颜色渐变" },
  { id: "animateMove", name: "component.public.animateMove", label: "位移" },
  { id: "visible", name: "component.public.animateVisible", label: "显隐" }
];

export const EDITOR_3D_ENVIRONMENT_PRESETS = [
  { value: "night", label: "夜景" },
  { value: "sunset", label: "日落" },
  { value: "dawn", label: "黎明" },
  { value: "warehouse", label: "仓库" },
  { value: "forest", label: "森林" },
  { value: "apartment", label: "室内" },
  { value: "studio", label: "摄影棚" },
  { value: "city", label: "城市" },
  { value: "park", label: "公园" },
  { value: "lobby", label: "大厅" }
];

export const EDITOR_3D_LIGHTING_PRESETS = [
  { value: "day", label: "白天" },
  { value: "noon", label: "正午" },
  { value: "sunset", label: "黄昏" },
  { value: "night", label: "夜晚" },
  { value: "studio", label: "柔和" }
];

export const EDITOR_3D_FLOOR_REFLECTIONS = [
  { value: "off", label: "关闭" },
  { value: "soft", label: "柔和" },
  { value: "strong", label: "强反射" }
];

export const EDITOR_3D_SKYBOX_PRESETS = [
  { value: "none", label: "无" },
  { value: "night", label: "星空" },
  { value: "sunset", label: "晚霞" },
  { value: "day", label: "晴空" },
  { value: "grid", label: "科技网格" },
  { value: "city", label: "城市" },
  { value: "indoor", label: "室内" }
];

export const EDITOR_3D_GROUND_STYLES = [
  { value: "grid", label: "网格" },
  { value: "solid", label: "纯色" },
  { value: "rsa", label: "地面反射" },
  { value: "texture", label: "纹理" }
];

/* ------------------------------ 字典缓存 ------------------------------ */

const dictionaryStore = new Map<string, AnyRec[]>();

export function setDictionary(key: string, items: AnyRec[]): void {
  dictionaryStore.set(key, Array.isArray(items) ? items : []);
}

export function getDictionary(key: string): AnyRec[] {
  return dictionaryStore.get(key) || [];
}

/** 根据设备/系统脚本接口返回的 jsonData 提取枚举选项。 */
export function extractEnumOptions(raw: unknown): Array<{ label: string; value: string }> {
  let parsed = raw;
  if (typeof parsed === "string") {
    try {
      parsed = JSON.parse(parsed);
    } catch {
      return String(parsed)
        .split(/[,，\n]/)
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => ({ label: item, value: item }));
    }
  }
  if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
    const record = parsed as AnyRec;
    const inner = record.list || record.data || record.options || record.rows;
    if (Array.isArray(inner)) parsed = inner;
  }
  if (!Array.isArray(parsed)) return [];
  return parsed.map((item: any, index: number) => {
    if (item && typeof item === "object") {
      return {
        label: String(item.label ?? item.text ?? item.name ?? item.title ?? item.value ?? `选项${index + 1}`),
        value: String(item.value ?? item.id ?? item.code ?? index)
      };
    }
    return { label: String(item), value: String(item) };
  });
}
