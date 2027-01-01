/**
 * DynamicValue 是迁移期对无法静态收窄的第三方/反编译动态数据的显式类型别名。
 * 新代码应优先使用具体接口或 unknown；历史业务逻辑在逐步补全类型前统一使用该别名。
 */
export type DynamicValue = ReturnType<typeof JSON.parse>;
export type DynamicRecord = Record<string, DynamicValue>;
export type DynamicArray = DynamicValue[];
