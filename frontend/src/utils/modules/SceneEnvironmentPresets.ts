// any-boundary: restored decompiled module surface
// Recovered webpack module 6aea from chunk-21f27fea.
// Extracted shared module 6aea

function createDefaultSceneGrid() {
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
function createSceneGridPreset(fieldValue?: any, itemValue?: any) {
  var  sizeRecord: any = {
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
    selectedValue: any = itemValue || {}, 
    mergedObject: any = Object.assign({}, sizeRecord, fieldValue || {}), 
    selectedValueSecondary: any = selectedValue.gridSize === 100 || selectedValue.size === 100, 
    selectedValueTertiary: any = selectedValue.gridDivisions === 50 || selectedValue.divisions === 50, 
    selectedValueQuaternary: any = "#cfd9d3" === selectedValue.gridColorGrid || "#cfd9d3" === selectedValue.colorGrid || "#dbe2df" === selectedValue.gridColorGrid || "#dbe2df" === selectedValue.colorGrid || "#cccccc" === selectedValue.gridColorGrid || "#cccccc" === selectedValue.colorGrid, 
    selectedValueQuinary: any = "#b8c3bd" === selectedValue.gridColorCenterLine || "#b8c3bd" === selectedValue.colorCenterLine || "#c8d1ce" === selectedValue.gridColorCenterLine || "#c8d1ce" === selectedValue.colorCenterLine || "#111111" === selectedValue.gridColorCenterLine || "#111111" === selectedValue.colorCenterLine, 
    computedValue: any = "#9daf9f" === selectedValue.backgroundColor2;
  return (selectedValue.backgroundColor && (mergedObject.backgroundColor = selectedValue.backgroundColor), selectedValue.backgroundColor2 && (mergedObject.backgroundColor2 = computedValue ? sizeRecord.backgroundColor2 : selectedValue.backgroundColor2), void 0 !== selectedValue.backgroundImage && (mergedObject.backgroundImage = selectedValue.backgroundImage), selectedValue.backgroundMode && (mergedObject.backgroundMode = selectedValue.backgroundMode), selectedValue.sceneEnvironmentPreset && (mergedObject.sceneEnvironmentPreset = selectedValue.sceneEnvironmentPreset), selectedValue.environmentPreset && (mergedObject.environmentPreset = selectedValue.environmentPreset), void 0 !== selectedValue.skyboxEnabled && (mergedObject.skyboxEnabled = selectedValue.skyboxEnabled), selectedValue.skyboxPreset) && (mergedObject.skyboxPreset = ["blueSky", "sunsetGlow", "deepNight", "customImage", "customHdri"].indexOf(selectedValue.skyboxPreset) >= 0 ? selectedValue.skyboxPreset : sizeRecord.skyboxPreset), (void 0 !== selectedValue.skyboxImage && (mergedObject.skyboxImage = selectedValue.skyboxImage), void 0 !== selectedValue.skyboxHdri && (mergedObject.skyboxHdri = selectedValue.skyboxHdri), void 0 !== selectedValue.groundEnabled && (mergedObject.groundEnabled = selectedValue.groundEnabled), selectedValue.groundStyle) && (mergedObject.groundStyle = ["slate", "sand", "oceanDark"].indexOf(selectedValue.groundStyle) >= 0 ? selectedValue.groundStyle : sizeRecord.groundStyle), void 0 !== selectedValue.sectionLength && (mergedObject.sectionLength = selectedValue.sectionLength), void 0 !== selectedValue.sectionWidth && (mergedObject.sectionWidth = selectedValue.sectionWidth), void 0 !== selectedValue.sectionHeight && (mergedObject.sectionHeight = selectedValue.sectionHeight), void 0 !== selectedValue.tunnelRadius && (mergedObject.tunnelRadius = selectedValue.tunnelRadius), selectedValue.lightingPreset && (mergedObject.lightingPreset = selectedValue.lightingPreset), selectedValue.floorReflection && (mergedObject.floorReflection = selectedValue.floorReflection), void 0 !== selectedValue.enhanceDepth && (mergedObject.enhanceDepth = selectedValue.enhanceDepth), void 0 !== selectedValue.modelOptimize && (mergedObject.modelOptimize = selectedValue.modelOptimize), void 0 !== selectedValue.size && (mergedObject.size = selectedValueSecondary ? sizeRecord.size : selectedValue.size), void 0 !== selectedValue.divisions && (mergedObject.divisions = selectedValueTertiary ? sizeRecord.divisions : selectedValue.divisions), selectedValue.colorCenterLine && (mergedObject.colorCenterLine = selectedValueQuinary ? sizeRecord.colorCenterLine : selectedValue.colorCenterLine), selectedValue.colorGrid && (mergedObject.colorGrid = selectedValueQuaternary ? sizeRecord.colorGrid : selectedValue.colorGrid), void 0 !== selectedValue.gridSize && (mergedObject.size = selectedValueSecondary ? sizeRecord.size : selectedValue.gridSize), void 0 !== selectedValue.gridDivisions && (mergedObject.divisions = selectedValueTertiary ? sizeRecord.divisions : selectedValue.gridDivisions), selectedValue.gridColorCenterLine && (mergedObject.colorCenterLine = selectedValueQuinary ? sizeRecord.colorCenterLine : selectedValue.gridColorCenterLine), selectedValue.gridColorGrid && (mergedObject.colorGrid = selectedValueQuaternary ? sizeRecord.colorGrid : selectedValue.gridColorGrid), selectedValue.lightSettings && (mergedObject.lightSettings = selectedValue.lightSettings), mergedObject;
}
function createSceneEnvironmentPreset(currentValue?: any) {
  var  skyRecord: any = {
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
  return skyRecord[currentValue] || skyRecord.sky;
}
function createDefaultSceneCamera() {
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
function isDefaultSceneCamera(cameraPositionValue?: any) {
  if (!cameraPositionValue || !cameraPositionValue.cameraPosition) return true;
  var  cameraPositionValueSecondary: any = cameraPositionValue.cameraPosition, 
    selectedValueSenary: any = cameraPositionValue.cameraTarget || {};
  return Math.abs(Number(cameraPositionValueSecondary.x) - 6) < 0.001 && Math.abs(Number(cameraPositionValueSecondary.y) - 5) < 0.001 && Math.abs(Number(cameraPositionValueSecondary.z) - 8) < 0.001 && Math.abs(Number(selectedValueSenary.x || 0)) < 0.001 && Math.abs(Number(selectedValueSenary.y || 0)) < 0.001 && Math.abs(Number(selectedValueSenary.z || 0)) < 0.001;
}
export { createDefaultSceneGrid };
export { createSceneGridPreset };
export { createSceneEnvironmentPreset };
export { createDefaultSceneCamera };
export { isDefaultSceneCamera };