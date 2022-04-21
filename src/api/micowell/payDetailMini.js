import request from '@/utils/request'

// 查询用户支付记录列表
export function listPayDetailMini(query) {
  return request({
    url: '/gymhall/payDetailMini/list',
    method: 'get',
    params: query
  })
}

// 查询用户支付记录详细
export function getPayDetailMini(id) {
  return request({
    url: '/gymhall/payDetailMini/' + id,
    method: 'get'
  })
}

// 新增用户支付记录
export function addPayDetailMini(data) {
  return request({
    url: '/gymhall/payDetailMini',
    method: 'post',
    data: data
  })
}

// 修改用户支付记录
export function updatePayDetailMini(data) {
  return request({
    url: '/gymhall/payDetailMini',
    method: 'put',
    data: data
  })
}

// 删除用户支付记录
export function delPayDetailMini(id) {
  return request({
    url: '/gymhall/payDetailMini/' + id,
    method: 'delete'
  })
}

// 导出用户支付记录
export function exportPayDetailMini(query) {
  return request({
    url: '/gymhall/payDetailMini/export',
    method: 'get',
    params: query
  })
}