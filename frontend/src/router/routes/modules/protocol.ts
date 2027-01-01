import type { RouteRecordRaw } from "vue-router";
import { children as snmpModbusChildren } from "./protocol/snmpModbus";
import { children as plcChildren } from "./protocol/plc";
import { children as meterChildren } from "./protocol/meter";
import { children as buildingChildren } from "./protocol/building";
import { children as otherChildren } from "./protocol/other";

// Router routes for the protocol domain.
export const routes: RouteRecordRaw[] = [];

export const children: RouteRecordRaw[] = [
  ...snmpModbusChildren,
  ...plcChildren,
  ...meterChildren,
  ...buildingChildren,
  ...otherChildren
];
