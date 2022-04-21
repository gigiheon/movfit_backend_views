import request from '@/utils/request'

// 查询设备故障日志列表
export function listIotError(query) {
  return request({
    url: '/micowell/iotError/list',
    method: 'get',
    params: query
  })
}

// 查询设备故障日志详细
export function getIotError(id) {
  return request({
    url: '/micowell/iotError/' + id,
    method: 'get'
  })
}

// 新增设备故障日志
export function addIotError(data) {
  return request({
    url: '/micowell/iotError',
    method: 'post',
    data: data
  })
}

// 修改设备故障日志
export function updateIotError(data) {
  return request({
    url: '/micowell/iotError',
    method: 'put',
    data: data
  })
}

// 删除设备故障日志
export function delIotError(id) {
  return request({
    url: '/micowell/iotError/' + id,
    method: 'delete'
  })
}

// 导出设备故障日志
export function exportIotError(query) {
  return request({
    url: '/micowell/iotError/export',
    method: 'get',
    params: query
  })
}