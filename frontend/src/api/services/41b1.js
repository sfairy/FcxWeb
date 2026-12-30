// Recovered webpack module 41b1 from chunk-f30b4c2c.
// Extracted shared module 41b1
import * as module_4 from "@/constants/modules/5530";
import * as module_5 from "@/constants/routes";
import * as module_6 from "@/api/services/b775";
function fn7() {
  return module_6.g(module_5.CUSTOMREPORTLIST, module_6.b.GET, {});
}
function fn8(param91) {
  return module_6.g(module_5.CUSTOMREPORTCREATE, module_6.b.POST, param91);
}
function fn9(param93) {
  return module_6.g("".concat(module_5.CUSTOMREPORTGET, "/").concat(encodeURIComponent(param93)), module_6.b.GET, {});
}
function fn10(param95, param96) {
  return module_6.g("".concat(module_5.CUSTOMREPORTUPDATE, "/").concat(encodeURIComponent(param95)), module_6.b.POST, module_4.a(module_4.a({}, param96), {}, {
    uuid: param95
  }));
}
function fn11(param99) {
  return module_6.g(module_5.CUSTOMREPORTDELETE, module_6.b.POST, {
    uuid: param99
  });
}
function fn12() {
  return module_6.g(module_5.CUSTOMREPORTDATASETS, module_6.b.GET, {});
}
function fn13(param101) {
  var local102 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    instance103 = new URLSearchParams({
      dataset: param101 || "history"
    });
  return local102.table && instance103.set("table", local102.table), module_6.g("".concat(module_5.CUSTOMREPORTFIELDS, "?").concat(instance103.toString()), module_6.b.GET, {});
}
function fn14(param107) {
  return module_6.g(module_5.CUSTOMREPORTPREVIEW, module_6.b.POST, param107, {
    timeout: 120000
  });
}
function fn15() {
  return module_6.g(module_5.CUSTOMREPORTDATASOURCES, module_6.b.GET, {});
}
function fn16(param109) {
  return module_6.g(module_5.CUSTOMREPORTDATASOURCE, module_6.b.POST, param109);
}
function fn17(param111, param112) {
  return module_6.g("".concat(module_5.CUSTOMREPORTDATASOURCE, "/").concat(encodeURIComponent(param111)), module_6.b.POST, module_4.a(module_4.a({}, param112), {}, {
    uuid: param111
  }));
}
function fn18(param115) {
  return module_6.g(module_5.CUSTOMREPORTDATASOURCEDELETE, module_6.b.POST, {
    uuid: param115
  });
}
function fn19(param117) {
  return module_6.g(module_5.CUSTOMREPORTDATASOURCETEST, module_6.b.POST, param117);
}
function fn20(param119) {
  return module_6.g("".concat(module_5.CUSTOMREPORTDATASOURCETABLES, "?uuid=").concat(encodeURIComponent(param119)), module_6.b.GET, {});
}
function fn21(param121, param122) {
  return module_6.g("".concat(module_5.CUSTOMREPORTDATASOURCECOLUMNS, "?uuid=").concat(encodeURIComponent(param121), "&table=").concat(encodeURIComponent(param122 || "")), module_6.b.GET, {});
}
function fn22(param125, param126, param127, param128) {
  var instance129 = new URLSearchParams({
    uuid: param125,
    table: param126,
    column: param127,
    search: param128 || ""
  });
  return module_6.g("".concat(module_5.CUSTOMREPORTDATASOURCEVALUES, "?").concat(instance129.toString()), module_6.b.GET, {});
}
function fn23(param135) {
  return module_6.g(module_5.CUSTOMREPORTDATASOURCESQLPREVIEW, module_6.b.POST, param135, {
    timeout: 120000
  });
}
function fn24(param137) {
  return module_6.g("".concat(module_5.CUSTOMREPORTPUBLISH, "/").concat(encodeURIComponent(param137), "/Publish"), module_6.b.POST, {});
}
function fn25(param139) {
  return module_6.g("".concat(module_5.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(param139), "/Versions"), module_6.b.GET, {});
}
function fn26(param141, param142) {
  return module_6.g("".concat(module_5.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(param141), "/Version/").concat(encodeURIComponent(param142)), module_6.b.GET, {});
}
function fn27(param145) {
  return module_6.g("".concat(module_5.CUSTOMREPORTVERSIONS, "/").concat(encodeURIComponent(param145), "/PublishedVersion"), module_6.b.GET, {});
}
function fn28() {
  return module_6.g(module_5.CUSTOMREPORTGROUPS, module_6.b.GET, {});
}
function fn29(param147) {
  return module_6.g(module_5.CUSTOMREPORTGROUP, module_6.b.POST, param147);
}
function fn30(param149, param150) {
  return module_6.g("".concat(module_5.CUSTOMREPORTGROUP, "/").concat(encodeURIComponent(param149)), module_6.b.POST, module_4.a(module_4.a({}, param150), {}, {
    uuid: param149
  }));
}
function fn31(param153) {
  return module_6.g(module_5.CUSTOMREPORTGROUPDELETE, module_6.b.POST, {
    uuid: param153
  });
}
function fn32(param155) {
  var local156 = param155 ? "?templateUuid=".concat(encodeURIComponent(param155)) : "";
  return module_6.g("".concat(module_5.CUSTOMREPORTEVENTS).concat(local156), module_6.b.GET, {});
}
function fn33(param159) {
  return module_6.g(module_5.CUSTOMREPORTEVENT, module_6.b.POST, param159);
}
function fn34(param161, param162) {
  return module_6.g("".concat(module_5.CUSTOMREPORTEVENT, "/").concat(encodeURIComponent(param161)), module_6.b.POST, module_4.a(module_4.a({}, param162), {}, {
    uuid: param161
  }));
}
function fn35(param165) {
  return module_6.g(module_5.CUSTOMREPORTEVENTDELETE, module_6.b.POST, {
    uuid: param165
  });
}
function fn36(param167) {
  var local168 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8,
    instance169 = new URLSearchParams({
      page: String(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1),
      pageSize: String(local168)
    });
  return param167 && instance169.set("templateUuid", param167), module_6.g("".concat(module_5.CUSTOMREPORTRUNS, "?").concat(instance169.toString()), module_6.b.GET, {});
}
function fn37(param173) {
  return module_6.g("".concat(module_5.CUSTOMREPORTRUNDOWNLOAD, "/").concat(encodeURIComponent(param173), "/Download"), module_6.b.GET, {}, {
    responseType: "blob"
  });
}
function fn38(param175) {
  var local176 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return module_6.g("".concat(module_5.CUSTOMREPORTUPDATE, "/").concat(encodeURIComponent(param175), "/Run"), module_6.b.POST, local176);
}
function fn39(param179) {
  var local180 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return module_6.g("".concat(module_5.CUSTOMREPORTRUNS.replace(/Runs$/, "Run"), "/").concat(encodeURIComponent(param179), "/Retry"), module_6.b.POST, local180);
}
function fn40() {
  return module_6.g(module_5.CUSTOMREPORTRETENTION, module_6.b.GET, {});
}
function fn41(param183) {
  return module_6.g(module_5.CUSTOMREPORTRETENTION, module_6.b.POST, param183);
}
function fn42(param185) {
  return module_6.g("".concat(module_5.CUSTOMREPORTARCHIVEDIRS, "?path=").concat(encodeURIComponent(param185 || "")), module_6.b.GET, {});
}
function fn43(param187) {
  return module_6.g("".concat(module_5.CUSTOMREPORTSCHEMES, "?templateUuid=").concat(encodeURIComponent(param187 || "")), module_6.b.GET, {});
}
function fn44(param189) {
  return module_6.g(module_5.CUSTOMREPORTSCHEME, module_6.b.POST, param189);
}
function fn45(param191, param192) {
  return module_6.g(module_5.CUSTOMREPORTSCHEMEDELETE, module_6.b.POST, {
    uuid: param191,
    templateUuid: param192
  });
}
export { fn7 as B };
export { fn8 as a };
export { fn9 as l };
export { fn10 as I };
export { fn11 as e };
export { fn12 as v };
export { fn13 as m };
export { fn14 as D };
export { fn15 as u };
export { fn16 as b };
export { fn17 as J };
export { fn18 as f };
export { fn19 as H };
export { fn20 as s };
export { fn21 as r };
export { fn22 as t };
export { fn23 as C };
export { fn24 as E };
export { fn25 as A };
export { fn26 as o };
export { fn27 as p };
export { fn28 as x };
export { fn29 as d };
export { fn30 as L };
export { fn31 as h };
export { fn32 as w };
export { fn33 as c };
export { fn34 as K };
export { fn35 as g };
export { fn36 as y };
export { fn37 as j };
export { fn38 as k };
export { fn39 as F };
export { fn40 as n };
export { fn41 as M };
export { fn42 as q };
export { fn43 as z };
export { fn44 as G };
export { fn45 as i };
