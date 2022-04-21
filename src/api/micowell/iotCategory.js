import request from '@/utils/request'

// 查询设备类别列表
export function listIotCategory(query) {
  return request({
    url: '/micowell/iotCategory/list',
    method: 'get',
    params: query
  })
}

// 查询设备类别详细
export function getIotCategory(iotCategoryId) {
  return request({
    url: '/micowell/iotCategory/' + iotCategoryId,
    method: 'get'
  })
}

// 新增设备类别
export function addIotCategory(data) {
  return request({
    url: '/micowell/iotCategory',
    method: 'post',
    data: data
  })
}

// 修改设备类别
export function updateIotCategory(data) {
  return request({
    url: '/micowell/iotCategory',
    method: 'put',
    data: data
  })
}

// 删除设备类别
export function delIotCategory(iotCategoryId) {
  return request({
    url: '/micowell/iotCategory/' + iotCategoryId,
    method: 'delete'
  })
}

// 导出设备类别
export function exportIotCategory(query) {
  return request({
    url: '/micowell/iotCategory/export',
    method: 'get',
    params: query
  })
}