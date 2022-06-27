import request from '@/utils/request'

// 查询设备型号列表
export function listDeviceInfo(query) {
  return request({
    url: '/gymhall/deviceInfo/list',
    method: 'get',
    params: query
  })
}

// 查询设备型号详细
export function getDeviceInfo(id) {
  return request({
    url: '/gymhall/deviceInfo/' + id,
    method: 'get'
  })
}

// 新增设备型号
export function addDeviceInfo(data) {
  return request({
    url: '/gymhall/deviceInfo',
    method: 'post',
    data: data
  })
}

// 修改设备型号
export function updateDeviceInfo(data) {
  return request({
    url: '/gymhall/deviceInfo',
    method: 'put',
    data: data
  })
}

// 删除设备型号
export function delDeviceInfo(id) {
  return request({
    url: '/gymhall/deviceInfo/' + id,
    method: 'delete'
  })
}

// 导出设备型号
export function exportDeviceInfo(query) {
  return request({
    url: '/gymhall/deviceInfo/export',
    method: 'get',
    params: query
  })
}