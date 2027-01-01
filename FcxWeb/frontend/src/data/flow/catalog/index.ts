// Flow component catalog assembled from category groups in original order.
import { items as actionItems } from "./action";
import { items as commonItems } from "./common";
import { items as customItems } from "./custom";
import { items as externalCoreItems } from "./externalCore";
import { items as externalIntegrationItems } from "./externalIntegration";
import { items as externalMessagingItems } from "./externalMessaging";
import { items as externalServicesItems } from "./externalServices";
import { items as filterItems } from "./filter";
import { items as flowItems } from "./flow";
import { items as aiItems } from "./ai";
import { items as ciItems } from "./ci";
import { items as iotModbusOpcuaItems } from "./iotModbusOpcua";
import { items as iotSerialItems } from "./iotSerial";
import { items as statsItems } from "./stats";
import { items as transformItems } from "./transform";
import { items as endpointCoreItems } from "./endpointCore";
import { items as endpointStreamItems } from "./endpointStream";
import { items as endpointBrokersItems } from "./endpointBrokers";

export const itemList: DynamicValue = [
  ...actionItems,
  ...commonItems,
  ...customItems,
  ...externalCoreItems,
  ...externalIntegrationItems,
  ...externalMessagingItems,
  ...externalServicesItems,
  ...filterItems,
  ...flowItems,
  ...aiItems,
  ...ciItems,
  ...iotModbusOpcuaItems,
  ...iotSerialItems,
  ...statsItems,
  ...transformItems,
  ...endpointCoreItems,
  ...endpointStreamItems,
  ...endpointBrokersItems,
];
