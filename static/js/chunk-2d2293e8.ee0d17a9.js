(window.webpackJsonp=window.webpackJsonp||[]).push([["chunk-2d2293e8"],{
/***/dd2d:
/***/function(t,e,r){"use strict";
/* harmony export (binding) */r.d(e,"b",(function(){return g})),
/* harmony export (binding) */r.d(e,"a",(function(){return S}));
/* harmony import */var a=r("2909"),n=r("5530"),o=r("53ca"),l=(r("d9e2"),r("99af"),r("4de4"),r("caad"),r("d81d"),r("14d9"),r("b65f"),r("a9e3"),r("f00c"),r("d3b7"),r("ac1f"),r("466d"),r("38cf"),r("cc71"),r("c5d0"),r("0643"),r("2382"),r("4e3e"),r("a573"),r("159b"),["rows","matrix","panel"]),i={bold:!0,fontSize:14,align:"center"},c={bold:!0,backgroundColor:"#EAF3FB",align:"center"},u={bold:!0},d={bold:!0,backgroundColor:"#EAF3FB",align:"center"},f={bold:!0,fontSize:18,align:"center"};
/* harmony import */function m(t){return null==t?"":String(t)}
/**
 * 清洗表头文字：AI 偶尔把列标题写成「{{字段名}}」，直接当表头会出现变量。
 * 这里剥掉一层花括号取字段名，保证表头永远是文本而不是绑定占位符。
 */function s(t){var e=m(t&&(t.label||t.key)||""),r=e.match(/^\{\{\s*([^{}]+?)\s*\}\}$/);return r?r[1]:e}function b(t){for(var e="",r=t+1;r>0;){var a=(r-1)%26;e=String.fromCharCode(65+a)+e,r=Math.floor((r-1)/26)}return e}
// 统计公式区间上界：写足够大，明细展开后仍能覆盖全部数据
function h(t,e,r,a){var n={sum:"SUM",total:"SUM",avg:"AVERAGE",average:"AVERAGE",max:"MAX",min:"MIN",count:"COUNT",counta:"COUNTA"}[String(t||"").toLowerCase()];return n?"=".concat(n,"(").concat(e).concat(r,":").concat(e).concat(a,")"):""}
/**
 * 将样式描述对象转为 cellData 属性对象。
 * 支持：bold, fontSize, fontColor, backgroundColor, italic, align, numberFormat
 */function y(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!t||"object"!==Object(o.a)(t))return Object(n.a)({},e);var r=Object(n.a)({},e);if(void 0!==t.bold&&t.bold&&(r.bold=!0),t.fontSize&&(r.fontSize=Number(t.fontSize)||void 0),t.fontColor&&(r.fontColor=t.fontColor),t.backgroundColor&&(r.backgroundColor=t.backgroundColor),t.italic&&(r.italic=!0),void 0!==t.align){var a=Number(t.align);r.align=Number.isFinite(a)&&a>=0&&a<=3?a:"center"===String(t.align)?2:"right"===String(t.align)?3:0}return t.numberFormat&&(r.numberFormat=t.numberFormat),r}
/**
 * 宽容解析整数：支持 9 / "9" / "9h" / "h9" 等写法，解析不出时回退。
 */function v(t,e){if(null==t||""===t)return e;if("number"==typeof t)return Number.isFinite(t)?Math.trunc(t):e;var r=String(t).match(/-?\d+/);if(!r)return e;var a=Number(r[0]);return Number.isFinite(a)?a:e}
/**
 * 归一化 AI 输出：补齐缺省字段，并支持用 bucketPattern 批量声明时间桶。
 * 例：{type:'hour', from:0, to:23} → h0..h23
 */function g(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=Object(n.a)({},t),r=String(e.layout||"rows");
// bucketPattern 是「期望的时间桶规格」，优先级高于 AI 可能随手附带的残缺 buckets。
// 例：pattern {from:0,to:9} 期望 10 列；若 AI 同时只塞了 3 个 buckets，必须按 pattern 重建，
// 否则表格只会出现 0h/1h/2h（历史上表现为「只显示到 5 小时」）。
if(e.layout=l.includes(r)?r:"rows",e.bucketPattern){var a=e.bucketPattern,o=v(a.from,0),m=v(a.to,23);m<o&&(m=o);var s=m-o+1;if((Array.isArray(e.buckets)?e.buckets:[]).length!==s){for(var b=Number(a.width)||64,h=[],g=Math.min(s,60),w=o;w<o+g;w+=1)h.push({key:"".concat(a.keyPrefix||"h").concat(w),label:"".concat(a.labelPrefix||"").concat(w).concat(void 0===a.labelSuffix?"h":a.labelSuffix),width:b});e.buckets=h}}
// 合并样式默认值
return e._titleStyle=y(e.titleStyle,i),e._headerStyle=y(e.headerStyle,c),e._statsStyle=y(e.statsStyle,u),e._cardLabelStyle=y(e.cardLabelStyle,d),e._cardValueStyle=y(e.cardValueStyle,f),e}
/**
 * rows：行 = 记录，列 = 指标。
 * 标题（可选）→ 表头 → 明细模板行 → 统计行（在明细之后，展开时自动下推）。
 */var w={rows:function(t){var e=Array.isArray(t.columns)?t.columns:[];if(!e.length)throw new Error("rows 布局需要 columns");var r=Array.isArray(t.stats)?t.stats:[],a={},o=[],l=0,i=e.length-1,c=t.title||t.reportName;c&&(a[l]={0:y(t._titleStyle,{v:m(c)})},o.push({startRow:l,startColumn:0,endRow:l,endColumn:i}),l+=1);var u=l;a[u]={},e.forEach((function(e,r){var o=y(e.headerStyle,{});a[u][r]=y(o,Object(n.a)({v:s(e)},t._headerStyle))}));var d=l+=1;a[d]={},e.forEach((function(t,e){var r=y(t.detailStyle,{}),n=t.key?{v:"{{".concat(t.key,"}}")}:{};"number"===t.type&&(n.numeric=!0),
// 列级对齐：提示词允许 `column.align`（金额右对齐等），旧代码只读 detailStyle.align，
// 导致顶层 align 写法的列全部按默认左对齐。
void 0!==t.align&&null!==t.align&&void 0===r.align&&Object.assign(r,y({align:t.align},{}));
// 优先用 numberFormat，否则把 decimals 转成等价格式（提示词允许两种写法）
var o=t.numberFormat;if(!o&&void 0!==t.decimals&&null!==t.decimals){var l=Math.max(0,Math.min(6,Number(t.decimals)||0));o=l>0?"0.".concat("0".repeat(l)):"0"}o&&(n.numberFormat=o),a[d][e]=y(r,n)})),l+=1;var f=d+1;r.forEach((function(r){a[l]={0:y(t._statsStyle,{v:m(r.label||r.type)})},e.forEach((function(t,e){if(0!==e)if("number"===t.type){var n=h(r.type,b(e),f,1e3);a[l][e]=n?{f:n,numeric:!0}:{}}else a[l][e]={}})),l+=1}));
// 表格级边框标记（供 univerAdapter 对整体区域加边框）
var v=t.tableStyle&&t.tableStyle.border?{startRow:c?0:u,startColumn:0,endRow:l-1,endColumn:i}:null;return{cellData:a,mergeData:o,detailRow:d,headerRow:u,lastColumn:i,columnWidths:e.map((function(t){return Number(t.width)||("number"===t.type?110:140)})),fields:e.map((function(t,e){return t.key?{field:t.key,label:t.label||t.key,column:e}:null})).filter(Boolean),borderInfo:v}}
/**
 * matrix：行 = 一个维度（测点/设备），列 = 时间桶。
 * 标题（可选）→ 表头 → 统计行（可选）→ 明细模板行。
 */,matrix:function(t){var e=Array.isArray(t.rowFields)?t.rowFields:[],r=Array.isArray(t.buckets)?t.buckets:[];if(!e.length)throw new Error("matrix 布局需要 rowFields");if(!r.length)throw new Error("matrix 布局需要 buckets");var n=Array.isArray(t.stats)?t.stats:[],o={},l=[],i=0,c=e.length+r.length-1,u=t.title||t.reportName;u&&(o[i]={0:y(t._titleStyle,{v:m(u)})},l.push({startRow:i,startColumn:0,endRow:i,endColumn:c}),i+=1);var d=i;o[d]={},e.forEach((function(e,r){o[d][r]=y(t._headerStyle,{v:s(e)})})),r.forEach((function(r,a){o[d][e.length+a]=y(t._headerStyle,{v:s(r)})}));var f=(i+=1)+n.length,v=f+1;n.forEach((function(a){o[i]={},o[i][e.length-1]=y(t._statsStyle,{v:m(a.label||a.type)}),r.forEach((function(t,r){var n=e.length+r,l=h(a.type,b(n),v,1e3);o[i][n]=l?{f:l,numeric:!0}:{}})),i+=1})),o[f]={},e.forEach((function(t,e){o[f][e]=t.key?{v:"{{".concat(t.key,"}}")}:{}})),r.forEach((function(t,r){
// 桶列：有 key 时绑定透视图返回的 h0..hn 字段，否则留空由使用者逐格绑定
o[f][e.length+r]=t.key?{v:"{{".concat(t.key,"}}"),numeric:!0}:{}})),
// 统计标签写在最后一列，其余维度列纵向合并
n.length>1&&e.forEach((function(t,r){r!==e.length-1&&l.push({startRow:d+1,startColumn:r,endRow:f-1,endColumn:r})}));var g=e.map((function(t){return Number(t.width)||130}));r.forEach((function(t){return g.push(Number(t.width)||64)}));var w=t.tableStyle&&t.tableStyle.border?{startRow:u?0:d,startColumn:0,endRow:f+(n.length||0),endColumn:c}:null;return{cellData:o,mergeData:l,detailRow:f,headerRow:d,lastColumn:c,columnWidths:g,fields:[].concat(Object(a.a)(e),Object(a.a)(r)).map((function(t,e){return t.key?{field:t.key,label:t.label||t.key,column:e}:null})).filter(Boolean),borderInfo:w}}
/**
 * panel：单值看板。每张卡一个指标，值用 TAG() 取当前查询结果里的点位值。
 */,panel:function(t){var e=Array.isArray(t.cards)?t.cards:[];if(!e.length)throw new Error("panel 布局需要 cards");var r={},a=[],n=0,o=t.title||t.reportName;o&&(r[n]={0:y(t._titleStyle,{v:m(o)})},a.push({startRow:n,startColumn:0,endRow:n,endColumn:e.length-1}),n+=1);var l=n,i=n+1;return r[l]={},r[i]={},e.forEach((function(e,a){r[l][a]=y(t._cardLabelStyle,{v:s(e)});var n=e.formula||(e.key?'=TAG("'.concat(e.key,'")'):""),o=n?{f:n,numeric:!0}:{};(void 0!==e.decimals||e.numberFormat)&&(o.numberFormat=e.numberFormat||"0.".concat("0".repeat(Math.max(0,Math.min(6,Number(e.decimals)||0))))),r[i][a]=y(t._cardValueStyle,o)})),{cellData:r,mergeData:a,detailRow:i,headerRow:l,lastColumn:e.length-1,columnWidths:e.map((function(t){return Number(t.width)||150})),fields:[]}}};
/**
 * 把布局描述渲染成单元格结构。抛错表示描述不合法（前端会提示用户重试）。
 */function S(){var t=g(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}),e=w[t.layout];if(!e)throw new Error("不支持的布局: ".concat(t.layout));var r=e(t);return Object(n.a)(Object(n.a)({},r),{},{layout:t.layout})}
/* unused harmony default export */}}]);