import request from '@/utils/request'

// 查询设备异常列表列表
export function listDeviceError(query) {
  return request({
    url: '/gymhall/deviceError/list',
    method: 'get',
    params: query
  })
}

// 查询设备异常列表详细
export function getDeviceError(id) {
  return request({
    url: '/gymhall/deviceError/' + id,
    method: 'get'
  })
}

// 新增设备异常列表
export function addDeviceError(data) {
  return request({
    url: '/gymhall/deviceError',
    method: 'post',
    data: data
  })
}

// 修改设备异常列表
export function updateDeviceError(data) {
  return request({
    url: '/gymhall/deviceError',
    method: 'put',
    data: data
  })
}

// 删除设备异常列表
export function delDeviceError(id) {
  return request({
    url: '/gymhall/deviceError/' + id,
    method: 'delete'
  })
}

// 导出设备异常列表
export function exportDeviceError(query) {
  return request({
    url: '/gymhall/deviceError/export',
    method: 'get',
    params: query
  })
}