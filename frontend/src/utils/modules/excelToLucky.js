// Excel-to-LuckySheet conversion helper.
export function transformExcelToLucky(file, onSuccess) {
  if (typeof onSuccess === "function") onSuccess({
    sheets: [],
    info: {}
  });
  return Promise.resolve({
    sheets: [],
    info: {}
  });
}
const excelToLuckyExports = {
  transformExcelToLucky
};
export { excelToLuckyExports };
export default excelToLuckyExports;