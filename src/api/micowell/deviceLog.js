import request from '@/utils/request'

// 查询设备日志列表
export function listDeviceLog(query) {
  return request({
    url: '/gymhall/deviceLog/list',
    method: 'get',
    params: query
  })
}

// 查询设备总运行时间和累计错误
export function getInfo(blueTooth) {
  return request({
    url: '/gymhall/deviceLog/getInfo/' + blueTooth,
    method: 'get',
  })
} 

// 查询设备日志详细
export function getDeviceLog(id) {
  return request({
    url: '/gymhall/deviceLog/' + id,
    method: 'get'
  })
}

// 新增设备日志
export function addDeviceLog(data) {
  return request({
    url: '/gymhall/deviceLog',
    method: 'post',
    data: data
  })
}

// 修改设备日志
export function updateDeviceLog(data) {
  return request({
    url: '/gymhall/deviceLog',
    method: 'put',
    data: data
  })
}

// 删除设备日志
export function delDeviceLog(id) {
  return request({
    url: '/gymhall/deviceLog/' + id,
    method: 'delete'
  })
}

// 导出设备日志
export function exportDeviceLog(query) {
  return request({
    url: '/gymhall/deviceLog/export',
    method: 'get',
    params: query
  })
}