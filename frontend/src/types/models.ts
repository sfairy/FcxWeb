export interface FlowComponentField {
  name?: string
  label?: string
  type?: string
  defaultValue?: unknown
  [fieldName: string]: unknown
}

export interface FlowComponentDefinition {
  id?: string
  type?: string
  name?: string
  label?: string
  category?: string
  icon?: string
  [fieldName: string]: unknown
}

export interface FlowComponentMetaEntry {
  [fieldName: string]: unknown
}

export interface FlowComponentMetaItem extends FlowComponentMetaEntry {
  extends?: string
}

export interface ReportParameterItem {
  key?: string
  name?: string
  label?: string
  type?: string
  [fieldName: string]: unknown
}

export interface ReportFieldItem {
  key?: string
  name?: string
  label?: string
  [fieldName: string]: unknown
}

export interface DeviceTreeNode {
  id?: string | number
  label?: string
  title?: string
  children?: DeviceTreeNode[]
  [fieldName: string]: unknown
}

export interface RecipeModelItem {
  id?: string | number
  name?: string
  [fieldName: string]: unknown
}

export interface RouteMetaExtra {
  title?: string
  icon?: string
  chunk?: string
  permission?: string
  hidden?: boolean
  [fieldName: string]: unknown
}
