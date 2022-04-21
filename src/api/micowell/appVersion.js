import request from '@/utils/request'

// 查询App版本列表
export function listAppVersion(query) {
  return request({
    url: '/gymhall/appVersion/list',
    method: 'get',
    params: query
  })
}

// 查询App版本详细
export function getAppVersion(id) {
  return request({
    url: '/gymhall/appVersion/' + id,
    method: 'get'
  })
}

// 新增App版本
export function addAppVersion(data) {
  return request({
    url: '/gymhall/appVersion',
    method: 'post',
    data: data
  })
}

// 修改App版本
export function updateAppVersion(data) {
  return request({
    url: '/gymhall/appVersion',
    method: 'put',
    data: data
  })
}

// 删除App版本
export function delAppVersion(id) {
  return request({
    url: '/gymhall/appVersion/' + id,
    method: 'delete'
  })
}

// 导出App版本
export function exportAppVersion(query) {
  return request({
    url: '/gymhall/appVersion/export',
    method: 'get',
    params: query
  })
}