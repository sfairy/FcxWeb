// Excel 导出工具（还原 webpack 模块 e39e）：把表格数据按列字段映射导出为 xlsx 并触发下载。
// 列映射 json_fields 结构：{ 表头: 字段名 | { field, callback } }；
// 调用方（cloneExportDescriptor）可能已把行数据预转换为以表头为 key 的对象，
// 因此取值时同时兼容「行已按表头映射」与「行仍为原始字段」两种形态。
import type { DynamicValue } from "@/types/dynamic";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
function normalizeName(filename?: DynamicValue, fallback?: DynamicValue) {
  const base: DynamicValue = String(filename == null ? "" : filename).replace(/\.(xlsx|xls)$/i, "").trim();
  return (base || fallback || "export") + ".xlsx";
}
function normalizeFields(fields?: DynamicValue) {
  if (!fields) return [];
  if (Array.isArray(fields)) {
    return fields.map((entryItem?: DynamicValue) => {
      if (entryItem && typeof entryItem === "object") {
        const header: DynamicValue = entryItem.title || entryItem.label || entryItem.name || entryItem.header || entryItem.key || entryItem.field || "";
        return {
          header,
          spec: entryItem
        };
      }
      return {
        header: String(entryItem),
        spec: String(entryItem)
      };
    });
  }
  if (typeof fields === "object") {
    return Object.keys(fields).map((header?: DynamicValue) => ({
      header,
      spec: fields[header]
    }));
  }
  return [];
}
function resolveCell(tableRow?: DynamicValue, header?: DynamicValue, spec?: DynamicValue) {
  if (tableRow == null) return "";
  if (typeof spec === "string") {
    if (Object.prototype.hasOwnProperty.call(tableRow, header)) return tableRow[header];
    return Object.prototype.hasOwnProperty.call(tableRow, spec) ? tableRow[spec] : "";
  }
  if (spec && typeof spec === "object") {
    const field: DynamicValue = spec.field || spec.key || spec.prop || header;
    const hasHeader: DynamicValue = Object.prototype.hasOwnProperty.call(tableRow, header);
    const hasField: DynamicValue = Object.prototype.hasOwnProperty.call(tableRow, field);
    const raw: DynamicValue = hasField ? tableRow[field] : hasHeader ? tableRow[header] : "";
    if (typeof spec.callback === "function") return spec.callback(raw, tableRow);
    return raw;
  }
  return Object.prototype.hasOwnProperty.call(tableRow, header) ? tableRow[header] : "";
}
function buildWorkbook(tableRows?: DynamicValue, fields?: DynamicValue, sheetName?: DynamicValue) {
  const entryList: DynamicValue = Array.isArray(tableRows) ? tableRows : tableRows && typeof tableRows === "object" ? [tableRows] : [];
  const mapping: DynamicValue = normalizeFields(fields);
  const headers: DynamicValue = mapping.length ? mapping.map((entryItemSecondary?: DynamicValue) => entryItemSecondary.header) : entryList.length ? Object.keys(entryList[0]) : [];
  const payloadData: DynamicValue = entryList.map((tableRowSecondary?: DynamicValue) => {
    const out: DynamicValue = {};
    headers.forEach((header?: DynamicValue, itemIndex?: DynamicValue) => {
      const spec: DynamicValue = mapping[itemIndex] ? mapping[itemIndex].spec : header;
      const fieldValue: DynamicValue = mapping.length ? resolveCell(tableRowSecondary, header, spec) : tableRowSecondary[header];
      out[header] = fieldValue == null ? "" : fieldValue;
    });
    return out;
  });
  const workbook: DynamicValue = XLSX.utils.book_new();
  const sheet: DynamicValue = XLSX.utils.json_to_sheet(payloadData, {
    header: headers
  });
  if (headers.length) {
    const colWidths: DynamicValue = headers.map((header?: DynamicValue) => {
      let max: DynamicValue = String(header).length;
      payloadData.forEach((tableRowTertiary?: DynamicValue) => {
        const fieldValueSecondary: DynamicValue = tableRowTertiary[header];
        if (fieldValueSecondary != null) max = Math.max(max, String(fieldValueSecondary).length);
      });
      return {
        wch: Math.min(Math.max(max + 2, 10), 48)
      };
    });
    sheet["!cols"] = colWidths;
  }
  XLSX.utils.book_append_sheet(workbook, sheet, String(sheetName || "Sheet1").slice(0, 31) || "Sheet1");
  return workbook;
}
function exportWorkbook(tableRowsSecondary?: DynamicValue, fields?: DynamicValue, filename?: DynamicValue, sheetName?: DynamicValue) {
  try {
    const workbook: DynamicValue = buildWorkbook(tableRowsSecondary, fields, sheetName);
    const buffer: DynamicValue = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });
    const blob: DynamicValue = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
    saveAs(blob, normalizeName(filename));
    return Promise.resolve(blob);
  } catch (error: DynamicValue) {
    return Promise.reject(error);
  }
}
export function createExportDescriptor(tableRowsTertiary?: DynamicValue, fields?: DynamicValue, filename?: DynamicValue, sheetName?: DynamicValue) {
  return exportWorkbook(tableRowsTertiary, fields, filename, sheetName);
}
export function cloneExportDescriptor(tableRowsQuaternary?: DynamicValue, fields?: DynamicValue, filename?: DynamicValue, sheetName?: DynamicValue, _flag?: DynamicValue) {
  return exportWorkbook(tableRowsQuaternary, fields, filename, sheetName);
}
export default {
  createExportDescriptor,
  cloneExportDescriptor
};