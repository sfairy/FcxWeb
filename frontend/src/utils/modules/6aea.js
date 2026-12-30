// Recovered webpack module 6aea from chunk-21f27fea.
// Extracted shared module 6aea

function fn800() {
  return {
    size: 260,
    divisions: 100,
    colorCenterLine: "#74d9ef",
    colorGrid: "#4f7e89",
    backgroundColor: "#e3eeee",
    backgroundColor2: "#c7d2ce",
    backgroundImage: "",
    backgroundMode: "gradient",
    sceneEnvironmentPreset: "clearSky",
    environmentPreset: "sky",
    skyboxEnabled: true,
    skyboxPreset: "blueSky",
    skyboxImage: "",
    skyboxHdri: "",
    groundEnabled: true,
    groundStyle: "slate",
    sectionLength: 220,
    sectionWidth: 36,
    sectionHeight: 18,
    tunnelRadius: 18,
    lightingPreset: "day",
    floorReflection: "none",
    enhanceDepth: true,
    modelOptimize: false,
    lightSettings: {
      envIntensity: 1,
      ambientColor: "#ffffff",
      ambientIntensity: 1,
      directionalColor: "#ffffff",
      directionalIntensity: 0.9
    }
  };
}
function fn801(param813, param814) {
  var record815 = {
      size: 260,
      divisions: 100,
      colorCenterLine: "#74d9ef",
      colorGrid: "#4f7e89",
      backgroundColor: "#e3eeee",
      backgroundColor2: "#c7d2ce",
      backgroundImage: "",
      backgroundMode: "gradient",
      sceneEnvironmentPreset: "clearSky",
      environmentPreset: "sky",
      skyboxEnabled: true,
      skyboxPreset: "blueSky",
      skyboxImage: "",
      skyboxHdri: "",
      groundEnabled: true,
      groundStyle: "slate",
      sectionLength: 220,
      sectionWidth: 36,
      sectionHeight: 18,
      tunnelRadius: 18,
      lightingPreset: "day",
      floorReflection: "none",
      enhanceDepth: true,
      modelOptimize: false,
      lightSettings: {
        envIntensity: 1,
        ambientColor: "#ffffff",
        ambientIntensity: 1,
        directionalColor: "#ffffff",
        directionalIntensity: 0.9
      }
    },
    local816 = param814 || {},
    local817 = Object.assign({}, record815, param813 || {}),
    local818 = local816.gridSize === 100 || local816.size === 100,
    local819 = local816.gridDivisions === 50 || local816.divisions === 50,
    local820 = "#cfd9d3" === local816.gridColorGrid || "#cfd9d3" === local816.colorGrid || "#dbe2df" === local816.gridColorGrid || "#dbe2df" === local816.colorGrid || "#cccccc" === local816.gridColorGrid || "#cccccc" === local816.colorGrid,
    local821 = "#b8c3bd" === local816.gridColorCenterLine || "#b8c3bd" === local816.colorCenterLine || "#c8d1ce" === local816.gridColorCenterLine || "#c8d1ce" === local816.colorCenterLine || "#111111" === local816.gridColorCenterLine || "#111111" === local816.colorCenterLine,
    local822 = "#9daf9f" === local816.backgroundColor2;
  return (local816.backgroundColor && (local817.backgroundColor = local816.backgroundColor), local816.backgroundColor2 && (local817.backgroundColor2 = local822 ? record815.backgroundColor2 : local816.backgroundColor2), void 0 !== local816.backgroundImage && (local817.backgroundImage = local816.backgroundImage), local816.backgroundMode && (local817.backgroundMode = local816.backgroundMode), local816.sceneEnvironmentPreset && (local817.sceneEnvironmentPreset = local816.sceneEnvironmentPreset), local816.environmentPreset && (local817.environmentPreset = local816.environmentPreset), void 0 !== local816.skyboxEnabled && (local817.skyboxEnabled = local816.skyboxEnabled), local816.skyboxPreset) && (local817.skyboxPreset = ["blueSky", "sunsetGlow", "deepNight", "customImage", "customHdri"].indexOf(local816.skyboxPreset) >= 0 ? local816.skyboxPreset : record815.skyboxPreset), (void 0 !== local816.skyboxImage && (local817.skyboxImage = local816.skyboxImage), void 0 !== local816.skyboxHdri && (local817.skyboxHdri = local816.skyboxHdri), void 0 !== local816.groundEnabled && (local817.groundEnabled = local816.groundEnabled), local816.groundStyle) && (local817.groundStyle = ["slate", "sand", "oceanDark"].indexOf(local816.groundStyle) >= 0 ? local816.groundStyle : record815.groundStyle), void 0 !== local816.sectionLength && (local817.sectionLength = local816.sectionLength), void 0 !== local816.sectionWidth && (local817.sectionWidth = local816.sectionWidth), void 0 !== local816.sectionHeight && (local817.sectionHeight = local816.sectionHeight), void 0 !== local816.tunnelRadius && (local817.tunnelRadius = local816.tunnelRadius), local816.lightingPreset && (local817.lightingPreset = local816.lightingPreset), local816.floorReflection && (local817.floorReflection = local816.floorReflection), void 0 !== local816.enhanceDepth && (local817.enhanceDepth = local816.enhanceDepth), void 0 !== local816.modelOptimize && (local817.modelOptimize = local816.modelOptimize), void 0 !== local816.size && (local817.size = local818 ? record815.size : local816.size), void 0 !== local816.divisions && (local817.divisions = local819 ? record815.divisions : local816.divisions), local816.colorCenterLine && (local817.colorCenterLine = local821 ? record815.colorCenterLine : local816.colorCenterLine), local816.colorGrid && (local817.colorGrid = local820 ? record815.colorGrid : local816.colorGrid), void 0 !== local816.gridSize && (local817.size = local818 ? record815.size : local816.gridSize), void 0 !== local816.gridDivisions && (local817.divisions = local819 ? record815.divisions : local816.gridDivisions), local816.gridColorCenterLine && (local817.colorCenterLine = local821 ? record815.colorCenterLine : local816.gridColorCenterLine), local816.gridColorGrid && (local817.colorGrid = local820 ? record815.colorGrid : local816.gridColorGrid), local816.lightSettings && (local817.lightSettings = local816.lightSettings), local817;
}
function fn802(param833) {
  var record834 = {
    sky: {
      backgroundColor: "#e8f5ff",
      backgroundColor2: "#b7ddff"
    },
    sunset: {
      backgroundColor: "#fff0d9",
      backgroundColor2: "#ffb36f"
    },
    ocean: {
      backgroundColor: "#e5fbff",
      backgroundColor2: "#8fd8ef"
    },
    forest: {
      backgroundColor: "#ecf8ed",
      backgroundColor2: "#9fd6ad"
    },
    twilight: {
      backgroundColor: "#f0ecff",
      backgroundColor2: "#b6a7ff"
    },
    night: {
      backgroundColor: "#101827",
      backgroundColor2: "#273452"
    }
  };
  return record834[param833] || record834.sky;
}
function fn803() {
  return {
    cameraPosition: {
      x: 34,
      y: 16,
      z: 42
    },
    cameraTarget: {
      x: 0,
      y: 0,
      z: 0
    },
    cameraFov: 45
  };
}
function fn804(param837) {
  if (!param837 || !param837.cameraPosition) return true;
  var local838 = param837.cameraPosition,
    local839 = param837.cameraTarget || {};
  return Math.abs(Number(local838.x) - 6) < 0.001 && Math.abs(Number(local838.y) - 5) < 0.001 && Math.abs(Number(local838.z) - 8) < 0.001 && Math.abs(Number(local839.x || 0)) < 0.001 && Math.abs(Number(local839.y || 0)) < 0.001 && Math.abs(Number(local839.z || 0)) < 0.001;
}
export { fn800 as b };
export { fn801 as e };
export { fn802 as c };
export { fn803 as a };
export { fn804 as d };
