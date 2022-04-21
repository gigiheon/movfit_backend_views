import request from '@/utils/request'

// 查询体验馆菜品分类列表
export function listFoodCategory(query) {
  return request({
    url: '/micowell/foodCategory/list',
    method: 'get',
    params: query
  })
}

// 查询体验馆菜品分类详细
export function getFoodCategory(fcId) {
  return request({
    url: '/micowell/foodCategory/' + fcId,
    method: 'get'
  })
}

// 新增体验馆菜品分类
export function addFoodCategory(data) {
  return request({
    url: '/micowell/foodCategory',
    method: 'post',
    data: data
  })
}

// 修改体验馆菜品分类
export function updateFoodCategory(data) {
  return request({
    url: '/micowell/foodCategory',
    method: 'put',
    data: data
  })
}

// 删除体验馆菜品分类
export function delFoodCategory(fcId) {
  return request({
    url: '/micowell/foodCategory/' + fcId,
    method: 'delete'
  })
}

// 导出体验馆菜品分类
export function exportFoodCategory(query) {
  return request({
    url: '/micowell/foodCategory/export',
    method: 'get',
    params: query
  })
}