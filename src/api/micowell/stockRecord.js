import request from '@/utils/request'

// 查询库存变更记录列表
export function listStockRecord(query) {
  return request({
    url: '/gymhall/stockRecord/list',
    method: 'get',
    params: query
  })
}

// 查询库存变更记录详细
export function getStockRecord(id) {
  return request({
    url: '/gymhall/stockRecord/' + id,
    method: 'get'
  })
}

// 新增库存变更记录
export function addStockRecord(data) {
  return request({
    url: '/gymhall/stockRecord',
    method: 'post',
    data: data
  })
}

// 修改库存变更记录
export function updateStockRecord(data) {
  return request({
    url: '/gymhall/stockRecord',
    method: 'put',
    data: data
  })
}

// 删除库存变更记录
export function delStockRecord(id) {
  return request({
    url: '/gymhall/stockRecord/' + id,
    method: 'delete'
  })
}

// 导出库存变更记录
export function exportStockRecord(query) {
  return request({
    url: '/gymhall/stockRecord/export',
    method: 'get',
    params: query
  })
}