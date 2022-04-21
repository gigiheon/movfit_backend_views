import request from '@/utils/request'

// 查询支付模块列表
export function listPaymode(query) {
  return request({
    url: '/gymhall/paymode/list',
    method: 'get',
    params: query
  })
}

// 查询支付模块详细
export function getPaymode(id) {
  return request({
    url: '/gymhall/paymode/' + id,
    method: 'get'
  })
}

// 新增支付模块
export function addPaymode(data) {
  return request({
    url: '/gymhall/paymode',
    method: 'post',
    data: data
  })
}

// 修改支付模块
export function updatePaymode(data) {
  return request({
    url: '/gymhall/paymode',
    method: 'put',
    data: data
  })
}

// 删除支付模块
export function delPaymode(id) {
  return request({
    url: '/gymhall/paymode/' + id,
    method: 'delete'
  })
}

// 导出支付模块
export function exportPaymode(query) {
  return request({
    url: '/gymhall/paymode/export',
    method: 'get',
    params: query
  })
}