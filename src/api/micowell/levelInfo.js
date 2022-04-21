import request from '@/utils/request'

// 查询级别信息列表
export function listInfo(query) {
  return request({
    url: '/gymhall/levelInfo/list',
    method: 'get',
    params: query
  })
}

// 查询级别信息详细
export function getInfo(id) {
  return request({
    url: '/gymhall/levelInfo/' + id,
    method: 'get'
  })
}

// 新增级别信息
export function addInfo(data) {
  return request({
    url: '/gymhall/levelInfo',
    method: 'post',
    data: data
  })
}

// 修改级别信息
export function updateInfo(data) {
  return request({
    url: '/gymhall/levelInfo',
    method: 'put',
    data: data
  })
}

// 删除级别信息
export function delInfo(id) {
  return request({
    url: '/gymhall/levelInfo/' + id,
    method: 'delete'
  })
}

// 导出级别信息
export function exportInfo(query) {
  return request({
    url: '/gymhall/levelInfo/export',
    method: 'get',
    params: query
  })
}