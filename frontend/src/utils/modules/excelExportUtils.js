// Excel 导出工具（还原 webpack 模块 e39e）：把表格数据按列字段映射导出为 xlsx 并触发下载。
// 列映射 json_fields 结构：{ 表头: 字段名 | { field, callback } }；
// 调用方（cloneExportDescriptor）可能已把行数据预转换为以表头为 key 的对象，
// 因此取值时同时兼容「行已按表头映射」与「行仍为原始字段」两种形态。
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function normalizeName(filename, fallback) {
  const base = String(filename == null ? "" : filename).replace(/\.(xlsx|xls)$/i, "").trim();
  return (base || fallback || "export") + ".xlsx";
}

function normalizeFields(fields) {
  if (!fields) return [];
  if (Array.isArray(fields)) {
    return fields.map((item) => {
      if (item && typeof item === "object") {
        const header = item.title || item.label || item.name || item.header || item.key || item.field || "";
        return { header, spec: item };
      }
      return { header: String(item), spec: String(item) };
    });
  }
  if (typeof fields === "object") {
    return Object.keys(fields).map((header) => ({ header, spec: fields[header] }));
  }
  return [];
}

function resolveCell(row, header, spec) {
  if (row == null) return "";
  if (typeof spec === "string") {
    if (Object.prototype.hasOwnProperty.call(row, header)) return row[header];
    return Object.prototype.hasOwnProperty.call(row, spec) ? row[spec] : "";
  }
  if (spec && typeof spec === "object") {
    const field = spec.field || spec.key || spec.prop || header;
    const hasHeader = Object.prototype.hasOwnProperty.call(row, header);
    const hasField = Object.prototype.hasOwnProperty.call(row, field);
    const raw = hasField ? row[field] : hasHeader ? row[header] : "";
    if (typeof spec.callback === "function") return spec.callback(raw, row);
    return raw;
  }
  return Object.prototype.hasOwnProperty.call(row, header) ? row[header] : "";
}

function buildWorkbook(rows, fields, sheetName) {
  const list = Array.isArray(rows) ? rows : rows && typeof rows === "object" ? [rows] : [];
  const mapping = normalizeFields(fields);
  const headers = mapping.length ? mapping.map((item) => item.header) : list.length ? Object.keys(list[0]) : [];
  const data = list.map((row) => {
    const out = {};
    headers.forEach((header, index) => {
      const spec = mapping[index] ? mapping[index].spec : header;
      const value = mapping.length ? resolveCell(row, header, spec) : row[header];
      out[header] = value == null ? "" : value;
    });
    return out;
  });
  const workbook = XLSX.utils.book_new();
  const sheet = XLSX.utils.json_to_sheet(data, { header: headers });
  if (headers.length) {
    const colWidths = headers.map((header) => {
      let max = String(header).length;
      data.forEach((row) => {
        const value = row[header];
        if (value != null) max = Math.max(max, String(value).length);
      });
      return { wch: Math.min(Math.max(max + 2, 10), 48) };
    });
    sheet["!cols"] = colWidths;
  }
  XLSX.utils.book_append_sheet(workbook, sheet, String(sheetName || "Sheet1").slice(0, 31) || "Sheet1");
  return workbook;
}

function exportWorkbook(rows, fields, filename, sheetName) {
  try {
    const workbook = buildWorkbook(rows, fields, sheetName);
    const buffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    saveAs(blob, normalizeName(filename));
    return Promise.resolve(blob);
  } catch (error) {
    return Promise.reject(error);
  }
}

export function createExportDescriptor(rows, fields, filename, sheetName) {
  return exportWorkbook(rows, fields, filename, sheetName);
}

export function cloneExportDescriptor(rows, fields, filename, sheetName, _flag) {
  return exportWorkbook(rows, fields, filename, sheetName);
}

export default { createExportDescriptor, cloneExportDescriptor };
