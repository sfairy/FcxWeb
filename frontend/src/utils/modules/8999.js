// Recovered webpack module 8999 from chunk-21f27fea.
// Extracted shared module 8999
import * as module_846 from "@/utils/modules/53ca";
var local847 = 1920,
  local848 = 1080;
function fn849(param863) {
  var local864 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 200,
    local865 = String(null == param863 ? "" : param863).replace(/\s+/g, " ").trim();
  return local865.length > local864 ? local865.slice(0, local864) + "…" : local865;
}
function fn850(param869) {
  var local870 = String(null == param869 ? "" : param869),
    local871 = function (param879) {
      var local880 = String(null == param879 ? "" : param879).replace(/```(?:json)?/gi, "").replace(/```/g, ""),
        local881 = local880.indexOf("{");
      if (local881 < 0) return null;
      for (var local882 = 0, local883 = false, local884 = false, local885 = local881; local885 < local880.length; local885 += 1) {
        var local886 = local880[local885];
        if (local883) local884 ? local884 = false : "\\" === local886 ? local884 = true : "\"" === local886 && (local883 = false);else {
          if ("\"" === local886) local883 = true;else {
            if ("{" === local886) local882 += 1;else {
              if ("}" === local886 && (local882 -= 1) == 0) return local880.slice(local881, local885 + 1);
            }
          }
        }
      }
      return null;
    }(local870);
  if (!local871) throw new Error("AI 输出没有完整的 JSON 对象（可能被长度上限截断或返回了非 JSON 文本）：" + fn849(local870));
  try {
    return JSON.parse(local871);
  } catch (local895) {
    try {
      var local872 = function (param897) {
        for (var local898 = "", local899 = false, local900 = false, local901 = 0; local901 < param897.length; local901 += 1) {
          var local902 = param897[local901];
          if (local899) {
            local898 += local902;
            local900 ? local900 = false : "\\" === local902 ? local900 = true : "\"" === local902 && (local899 = false);
          } else {
            if ("\"" !== local902) {
              if ("," === local902) {
                for (var local903 = local901 + 1; local903 < param897.length && /\s/.test(param897[local903]);) local903 += 1;
                if ("}" === param897[local903] || "]" === param897[local903]) continue;
              }
              local898 += local902;
            } else {
              local899 = true;
              local898 += local902;
            }
          }
        }
        return local898;
      }(local871);
      return JSON.parse(local872);
    } catch (local911) {}
    var local873 = local895 && local895.message ? local895.message : String(local895);
    throw new Error("AI 输出 JSON 语法错误：" + local873 + "；片段：" + fn849(local871));
  }
}
function fn851(param913) {
  var local914 = param913 && param913.data && "object" === module_846.a(param913.data) ? param913.data : param913 || {};
  if (void 0 !== local914.code && local914.code !== 0 && "0" !== local914.code) throw new Error(local914.msg || "后端返回错误码 " + local914.code);
  var local915 = void 0 !== local914.result ? local914.result : local914;
  if ("string" == typeof local915 && (local915 = fn850(local915)), !local915 || "object" !== module_846.a(local915)) throw new Error("AI 返回内容为空");
  if (local915.components && Array.isArray(local915.components.cells) || !local915.data || !local915.data.components || !Array.isArray(local915.data.components.cells) || (local915 = local915.data), !local915.components || !Array.isArray(local915.components.cells) || local915.components.cells.length === 0) throw new Error("AI 返回内容缺少 components.cells");
  return local915;
}
function fn852(param919, param920) {
  var local921 = param919 && param919.layer || {},
    local922 = Number(param920 && param920.width) || Number(local921.width) || local847,
    local923 = Number(param920 && param920.height) || Number(local921.height) || local848,
    local924 = param919 && param919.components && Array.isArray(param919.components.cells) ? param919.components.cells : [],
    list925 = [],
    list926 = [],
    list927 = [];
  return local924.forEach(function (param937, param938) {
    var local939 = param937 && (param937.name || param937.shape) || "第 " + (param938 + 1) + " 个组件";
    if (param937 && "object" === module_846.a(param937) && param937.shape) {
      var local940 = Number(param937.x),
        local941 = Number(param937.y),
        local942 = Number(param937.width),
        local943 = Number(param937.height);
      if (![local940, local941, local942, local943].every(Number.isFinite) || local942 <= 0 || local943 <= 0) list927.push(local939);else {
        var local944 = Math.min(local942, local922),
          local945 = Math.min(local943, local923),
          local946 = Math.min(Math.max(0, local940), local922 - local944),
          local947 = Math.min(Math.max(0, local941), local923 - local945);
        local946 === local940 && local947 === local941 && local944 === local942 && local945 === local943 || list926.push(local939);
        param937.x = local946;
        param937.y = local947;
        param937.width = local944;
        param937.height = local945;
        param937.position && "object" === module_846.a(param937.position) && (param937.position.x = local946, param937.position.y = local947);
        param937.size && "object" === module_846.a(param937.size) && (param937.size.width = local944, param937.size.height = local945);
        var local948 = param937.data && param937.data.detail && param937.data.detail.style ? param937.data.detail.style.position : null;
        local948 && "object" === module_846.a(local948) && (local948.x = local946, local948.y = local947, local948.w = local944, local948.h = local945);
        list925.push(param937);
      }
    } else list927.push(local939);
  }), param919.components.cells = list925, {
    payload: param919,
    clamped: list926,
    dropped: list927
  };
}
export { fn850 as c };
export { fn851 as b };
export { fn852 as a };
