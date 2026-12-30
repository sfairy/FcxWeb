// Shared semantic component registry for recovered sub-components.
import AmisEditor from "@/components/common/AmisEditor.vue";
import CommonEditor from "@/components/common/CommonEditor.vue";
import CommonLayout from "@/components/common/CommonLayout.vue";
import CustomReportDataSourceManager from "@/components/report/CustomReportDataSourceManager.vue";
import CustomReportExternalControls from "@/components/report/CustomReportExternalControls.vue";
import CustomReportList from "@/components/report/CustomReportList.vue";
import ExceptionPage from "@/components/common/ExceptionPage.vue";
import Exp500 from "@/components/common/Exp500.vue";
import FlowHelp from "@/components/common/FlowHelp.vue";
import GB28181DeviceManager from "@/components/video/GB28181DeviceManager.vue";
import IEC104ModelNodeID from "@/components/common/IEC104ModelNodeID.vue";
import ISMDeviceConfig from "@/components/device/ISMDeviceConfig.vue";
import LoginPage from "@/components/common/LoginPage.vue";
import PageView from "@/components/common/PageView.vue";
import ProjectLayout from "@/components/common/ProjectLayout.vue";
import ReportQueryControls from "@/components/report/ReportQueryControls.vue";
import TextareaWithCount from "@/components/common/TextareaWithCount.vue";
import VueHoverMask from "@/components/common/VueHoverMask.vue";
import deviceDataModel from "@/components/device/deviceDataModel.vue";
import deviceTree from "@/components/device/deviceTree.vue";
import DiyDataHistory from "@/components/device/DiyDataHistory.vue";
import DiyDataHistoryData from "@/components/device/DiyDataHistoryData.vue";

export const registry = {
  AmisEditor,
  CommonEditor,
  CommonLayout,
  CustomReportDataSourceManager,
  CustomReportExternalControls,
  CustomReportList,
  ExceptionPage,
  Exp500,
  FlowHelp,
  GB28181DeviceManager,
  IEC104ModelNodeID,
  ISMDeviceConfig,
  LoginPage,
  PageView,
  ProjectLayout,
  ReportQueryControls,
  TextareaWithCount,
  VueHoverMask,
  deviceDataModel,
  deviceTree,
  DiyDataHistory,
  DiyDataHistoryData
};
export default registry;
