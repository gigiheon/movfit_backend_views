import request from '@/utils/request'

// 查询体验馆订餐订单列表
export function listFoodOrder(query) {
  return request({
    url: '/micowell/foodOrder/list',
    method: 'get',
    params: query
  })
}

// 查询体验馆订餐订单详细
export function getFoodOrder(orderId) {
  return request({
    url: '/micowell/foodOrder/' + orderId,
    method: 'get'
  })
}

// 新增体验馆订餐订单
export function addFoodOrder(data) {
  return request({
    url: '/micowell/foodOrder',
    method: 'post',
    data: data
  })
}

// 修改体验馆订餐订单
export function updateFoodOrder(data) {
  return request({
    url: '/micowell/foodOrder',
    method: 'put',
    data: data
  })
}

// 删除体验馆订餐订单
export function delFoodOrder(orderId) {
  return request({
    url: '/micowell/foodOrder/' + orderId,
    method: 'delete'
  })
}

// 导出体验馆订餐订单
export function exportFoodOrder(query) {
  return request({
    url: '/micowell/foodOrder/export',
    method: 'get',
    params: query
  })
}