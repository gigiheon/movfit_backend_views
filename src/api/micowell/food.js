import request from '@/utils/request'

// 查询体验馆菜品列表
export function listFood(query) {
  return request({
    url: '/micowell/food/list',
    method: 'get',
    params: query
  })
}

// 查询体验馆菜品详细
export function getFood(foodId) {
  return request({
    url: '/micowell/food/' + foodId,
    method: 'get'
  })
}

// 新增体验馆菜品
export function addFood(data) {
  return request({
    url: '/micowell/food',
    method: 'post',
    data: data
  })
}

// 修改体验馆菜品
export function updateFood(data) {
  return request({
    url: '/micowell/food',
    method: 'put',
    data: data
  })
}

// 删除体验馆菜品
export function delFood(foodId) {
  return request({
    url: '/micowell/food/' + foodId,
    method: 'delete'
  })
}

// 导出体验馆菜品
export function exportFood(query) {
  return request({
    url: '/micowell/food/export',
    method: 'get',
    params: query
  })
}