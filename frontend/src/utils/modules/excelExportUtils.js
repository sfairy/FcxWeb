// Excel export descriptor helpers (semantic replacement for webpack module e39e).
export function createExportDescriptor(rows, filename) {
  return { rows: rows || [], filename: filename || "export.xlsx" };
}
export function cloneExportDescriptor(rows, filename) { return createExportDescriptor(rows, filename); }
export default { createExportDescriptor, cloneExportDescriptor };
