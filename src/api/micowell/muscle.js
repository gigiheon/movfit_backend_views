import request from '@/utils/request'

// 查询上传记录列表
export function listMuscle(query) {
  return request({
    url: '/gymhall/muscle/list',
    method: 'get',
    params: query
  })
}

// 查询上传记录详细
export function getMuscle(id) {
  return request({
    url: '/gymhall/muscle/' + id,
    method: 'get'
  })
}

// 新增上传记录
export function addMuscle(data) {
  return request({
    url: '/gymhall/muscle',
    method: 'post',
    data: data
  })
}

// 修改上传记录
export function updateMuscle(data) {
  return request({
    url: '/gymhall/muscle',
    method: 'put',
    data: data
  })
}

// 删除上传记录
export function delMuscle(id) {
  return request({
    url: '/gymhall/muscle/' + id,
    method: 'delete'
  })
}

// 导出上传记录
export function exportMuscle(query) {
  return request({
    url: '/gymhall/muscle/export',
    method: 'get',
    params: query
  })
}