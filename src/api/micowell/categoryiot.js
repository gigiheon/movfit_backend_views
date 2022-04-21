import request from '@/utils/request'

// 查询物联网类别列表
export function listIot(query) {
  return request({
    url: '/gymhall/iot/list',
    method: 'get',
    params: query
  })
}

// 查询物联网类别详细
export function getIot(id) {
  return request({
    url: '/gymhall/iot/' + id,
    method: 'get'
  })
}

// 新增物联网类别
export function addIot(data) {
  return request({
    url: '/gymhall/iot',
    method: 'post',
    data: data
  })
}

// 修改物联网类别
export function updateIot(data) {
  return request({
    url: '/gymhall/iot',
    method: 'put',
    data: data
  })
}

// 删除物联网类别
export function delIot(id) {
  return request({
    url: '/gymhall/iot/' + id,
    method: 'delete'
  })
}

// 导出物联网类别
export function exportIot(query) {
  return request({
    url: '/gymhall/iot/export',
    method: 'get',
    params: query
  })
}