<template>
  <component :is="resolvedIcon" />
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Component } from "vue";
import {
  AlertOutlined,
  ApiOutlined,
  AppstoreOutlined,
  AuditOutlined,
  BarChartOutlined,
  BellOutlined,
  BranchesOutlined,
  CalendarOutlined,
  CaretRightOutlined,
  CheckCircleOutlined,
  CheckOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  CloseOutlined,
  CloudUploadOutlined,
  ClusterOutlined,
  CodeOutlined,
  CopyOutlined,
  DatabaseOutlined,
  DeleteOutlined,
  DeploymentUnitOutlined,
  DesktopOutlined,
  DoubleLeftOutlined,
  DoubleRightOutlined,
  DownloadOutlined,
  DownOutlined,
  EditOutlined,
  ExclamationCircleOutlined,
  ExportOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
  FileExcelOutlined,
  FileOutlined,
  FilterOutlined,
  FolderAddOutlined,
  FolderOpenOutlined,
  FolderOutlined,
  FormOutlined,
  FullscreenExitOutlined,
  FullscreenOutlined,
  GlobalOutlined,
  HddOutlined,
  HistoryOutlined,
  ImportOutlined,
  InfoCircleOutlined,
  LaptopOutlined,
  LeftOutlined,
  LoadingOutlined,
  LockOutlined,
  LogoutOutlined,
  MailOutlined,
  MinusOutlined,
  PictureOutlined,
  PlayCircleOutlined,
  PlusCircleOutlined,
  PlusOutlined,
  ProfileOutlined,
  QuestionCircleOutlined,
  ReloadOutlined,
  RightOutlined,
  SafetyOutlined,
  SaveOutlined,
  ScheduleOutlined,
  SearchOutlined,
  SettingOutlined,
  ShareAltOutlined,
  StepBackwardOutlined,
  StopOutlined,
  TableOutlined,
  ThunderboltOutlined,
  ToolOutlined,
  UnorderedListOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
  WarningOutlined,
  WechatOutlined,
  ZoomInOutlined
} from "@ant-design/icons-vue";

const props = defineProps<{ name?: string; type?: string }>();

const iconMap: Record<string, Component> = {
  alert: AlertOutlined,
  api: ApiOutlined,
  appstore: AppstoreOutlined,
  audit: AuditOutlined,
  backward: StepBackwardOutlined,
  "bar-chart": BarChartOutlined,
  bell: BellOutlined,
  branches: BranchesOutlined,
  calendar: CalendarOutlined,
  "caret-right": CaretRightOutlined,
  check: CheckOutlined,
  "check-circle": CheckCircleOutlined,
  "clock-circle": ClockCircleOutlined,
  close: CloseOutlined,
  "close-circle": CloseCircleOutlined,
  "cloud-upload": CloudUploadOutlined,
  cluster: ClusterOutlined,
  code: CodeOutlined,
  copy: CopyOutlined,
  database: DatabaseOutlined,
  delete: DeleteOutlined,
  "deployment-unit": DeploymentUnitOutlined,
  desktop: DesktopOutlined,
  "double-left": DoubleLeftOutlined,
  "double-right": DoubleRightOutlined,
  down: DownOutlined,
  download: DownloadOutlined,
  edit: EditOutlined,
  exclamation: ExclamationCircleOutlined,
  "exclamation-circle": ExclamationCircleOutlined,
  export: ExportOutlined,
  eye: EyeOutlined,
  "eye-invisible": EyeInvisibleOutlined,
  "file-excel": FileExcelOutlined,
  file: FileOutlined,
  filter: FilterOutlined,
  folder: FolderOutlined,
  "folder-add": FolderAddOutlined,
  "folder-open": FolderOpenOutlined,
  form: FormOutlined,
  fullscreen: FullscreenOutlined,
  "fullscreen-exit": FullscreenExitOutlined,
  global: GlobalOutlined,
  hdd: HddOutlined,
  history: HistoryOutlined,
  import: ImportOutlined,
  "info-circle": InfoCircleOutlined,
  laptop: LaptopOutlined,
  left: LeftOutlined,
  loading: LoadingOutlined,
  lock: LockOutlined,
  logout: LogoutOutlined,
  mail: MailOutlined,
  minus: MinusOutlined,
  picture: PictureOutlined,
  "play-circle": PlayCircleOutlined,
  plus: PlusOutlined,
  "plus-circle": PlusCircleOutlined,
  profile: ProfileOutlined,
  "question-circle": QuestionCircleOutlined,
  "question-circle-o": QuestionCircleOutlined,
  redo: ReloadOutlined,
  reload: ReloadOutlined,
  right: RightOutlined,
  safety: SafetyOutlined,
  save: SaveOutlined,
  schedule: ScheduleOutlined,
  search: SearchOutlined,
  setting: SettingOutlined,
  "share-alt": ShareAltOutlined,
  stop: StopOutlined,
  table: TableOutlined,
  thunderbolt: ThunderboltOutlined,
  tool: ToolOutlined,
  undo: ReloadOutlined,
  "unordered-list": UnorderedListOutlined,
  upload: UploadOutlined,
  user: UserOutlined,
  "video-camera": VideoCameraOutlined,
  warning: WarningOutlined,
  wechat: WechatOutlined,
  "zoom-in": ZoomInOutlined
};

function toPascalCase(value: string): string {
  return value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

const fallbackMap: Record<string, Component> = {
  minus: MinusOutlined,
  success: CheckCircleOutlined
};

const resolvedIcon = computed<Component>(() => {
  const raw = String(props.name ?? props.type ?? "").trim();
  if (!raw) return AppstoreOutlined;
  const normalized = raw.replace(/-o$/, "");
  if (iconMap[raw]) return iconMap[raw];
  if (iconMap[normalized]) return iconMap[normalized];
  if (fallbackMap[raw]) return fallbackMap[raw];
  const pascal = toPascalCase(normalized);
  if (pascal === "CustomNode" || pascal === "IconShipinjiankong") return AppstoreOutlined;
  return AppstoreOutlined;
});
</script>
