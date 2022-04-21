import request from '@/utils/request'

// 查询设备列表
export function listIot(query) {
  return request({
    url: '/micowell/iot/list',
    method: 'get',
    params: query
  })
}

// 查询设备详细
export function getIot(nameKey) {
  return request({
    url: '/micowell/iot/' + nameKey,
    method: 'get'
  })
}

// 新增设备
export function addIot(data) {
  return request({
    url: '/micowell/iot',
    method: 'post',
    data: data
  })
}

// 修改设备
export function updateIot(data) {
  return request({
    url: '/micowell/iot',
    method: 'put',
    data: data
  })
}

// 删除设备
export function delIot(iotId) {
  return request({
    url: '/micowell/iot/' + iotId,
    method: 'delete'
  })
}

// 导出设备
export function exportIot(query) {
  return request({
    url: '/micowell/iot/export',
    method: 'get',
    params: query
  })
}