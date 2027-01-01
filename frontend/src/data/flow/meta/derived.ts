// Derived category helpers based on catalog order and component metadata.
type Value = ReturnType<typeof JSON.parse>;
import { itemList } from "../catalog/index";
import { category, Input, relationTypes } from "./categoryDefs";
import { endpoints } from "./components/endpoints";
import { nodes } from "./components/nodes";
export const categoryRecord: Value = {
  category, component: { endpoints, nodes }, Input, "Input node already exists": "输入节点只能存在一个", relationTypes
};
export const valueMap: Value = new Map(itemList.map(function (entryItem?: Value) {
  return [entryItem.type, entryItem];
}));
export const selectedValue: Value = categoryRecord.component && categoryRecord.component.nodes || {};
export const selectedValueSecondary: Value = categoryRecord.component && categoryRecord.component.endpoints || {};
