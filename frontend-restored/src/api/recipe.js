// API —— recipe 业务域（对应控制器 dataRecipe）
import request from "@/utils/request"

// dataRecipe 相关接口
export function dataRecipeList(params) { return request({ url: "/v1/dataRecipe/list", method: "get", params }) }
export function dataRecipeAdd(data) { return request({ url: "/v1/dataRecipe/add", method: "post", data }) }
export function dataRecipeDel(params) { return request({ url: "/v1/dataRecipe/del", method: "delete", params }) }

