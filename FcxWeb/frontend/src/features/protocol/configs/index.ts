import { bacnetNodeIdConfig } from "@/features/protocol/configs/bacnet";
import { cjt188ModelDataConfig } from "@/features/protocol/configs/cjt188";
import { dlt645ModelDataConfig } from "@/features/protocol/configs/dlt645";
import { hj212NodeIdConfig } from "@/features/protocol/configs/hj212";
import { iec61850NodeIdConfig } from "@/features/protocol/configs/iec61850";
import { opcuaNodeIdConfig } from "@/features/protocol/configs/opcua";
import type { LegacyProtocolConfig } from "@/features/protocol/types";

export const protocolNodeIdConfigs: Record<string, LegacyProtocolConfig> = {
  opcua: opcuaNodeIdConfig,
  bacnet: bacnetNodeIdConfig,
  iec61850: iec61850NodeIdConfig,
  hj212: hj212NodeIdConfig,
  cjt188: cjt188ModelDataConfig,
  dlt645: dlt645ModelDataConfig
};

export {
  bacnetNodeIdConfig,
  cjt188ModelDataConfig,
  dlt645ModelDataConfig,
  hj212NodeIdConfig,
  iec61850NodeIdConfig,
  opcuaNodeIdConfig
};
