// any-boundary: restored decompiled module surface
// Excel 导出工具（还原 webpack 模块 e39e）：把表格数据按列字段映射导出为 xlsx 并触发下载。
// 列映射 json_fields 结构：{ 表头: 字段名 | { field, callback } }；
// 调用方（cloneExportDescriptor）可能已把行数据预转换为以表头为 key 的对象，
// 因此取值时同时兼容「行已按表头映射」与「行仍为原始字段」两种形态。
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
function normalizeName(filename?: any, fallback?: any) {
  const base: any = String(filename == null ? "" : filename).replace(/\.(xlsx|xls)$/i, "").trim();
  return (base || fallback || "export") + ".xlsx";
}
function normalizeFields(fields?: any) {
  if (!fields) return [];
  if (Array.isArray(fields)) {
    return fields.map((entryItem?: any) => {
      if (entryItem && typeof entryItem === "object") {
        const header: any = entryItem.title || entryItem.label || entryItem.name || entryItem.header || entryItem.key || entryItem.field || "";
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
    return Object.keys(fields).map((header?: any) => ({
      header,
      spec: fields[header]
    }));
  }
  return [];
}
function resolveCell(tableRow?: any, header?: any, spec?: any) {
  if (tableRow == null) return "";
  if (typeof spec === "string") {
    if (Object.prototype.hasOwnProperty.call(tableRow, header)) return tableRow[header];
    return Object.prototype.hasOwnProperty.call(tableRow, spec) ? tableRow[spec] : "";
  }
  if (spec && typeof spec === "object") {
    const field: any = spec.field || spec.key || spec.prop || header;
    const hasHeader: any = Object.prototype.hasOwnProperty.call(tableRow, header);
    const hasField: any = Object.prototype.hasOwnProperty.call(tableRow, field);
    const raw: any = hasField ? tableRow[field] : hasHeader ? tableRow[header] : "";
    if (typeof spec.callback === "function") return spec.callback(raw, tableRow);
    return raw;
  }
  return Object.prototype.hasOwnProperty.call(tableRow, header) ? tableRow[header] : "";
}
function buildWorkbook(tableRows?: any, fields?: any, sheetName?: any) {
  const entryList: any = Array.isArray(tableRows) ? tableRows : tableRows && typeof tableRows === "object" ? [tableRows] : [];
  const mapping: any = normalizeFields(fields);
  const headers: any = mapping.length ? mapping.map((entryItemSecondary?: any) => entryItemSecondary.header) : entryList.length ? Object.keys(entryList[0]) : [];
  const payloadData: any = entryList.map((tableRowSecondary?: any) => {
    const out: any = {};
    headers.forEach((header?: any, itemIndex?: any) => {
      const spec: any = mapping[itemIndex] ? mapping[itemIndex].spec : header;
      const fieldValue: any = mapping.length ? resolveCell(tableRowSecondary, header, spec) : tableRowSecondary[header];
      out[header] = fieldValue == null ? "" : fieldValue;
    });
    return out;
  });
  const workbook: any = XLSX.utils.book_new();
  const sheet: any = XLSX.utils.json_to_sheet(payloadData, {
    header: headers
  });
  if (headers.length) {
    const colWidths: any = headers.map((header?: any) => {
      let  max: any = String(header).length;
      payloadData.forEach((tableRowTertiary?: any) => {
        const fieldValueSecondary: any = tableRowTertiary[header];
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
function exportWorkbook(tableRowsSecondary?: any, fields?: any, filename?: any, sheetName?: any) {
  try {
    const workbook: any = buildWorkbook(tableRowsSecondary, fields, sheetName);
    const buffer: any = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });
    const blob: any = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
    saveAs(blob, normalizeName(filename));
    return Promise.resolve(blob);
  } catch (error: any) {
    return Promise.reject(error);
  }
}
export function createExportDescriptor(tableRowsTertiary?: any, fields?: any, filename?: any, sheetName?: any) {
  return exportWorkbook(tableRowsTertiary, fields, filename, sheetName);
}
export function cloneExportDescriptor(tableRowsQuaternary?: any, fields?: any, filename?: any, sheetName?: any, _flag?: any) {
  return exportWorkbook(tableRowsQuaternary, fields, filename, sheetName);
}
export default {
  createExportDescriptor,
  cloneExportDescriptor
};
