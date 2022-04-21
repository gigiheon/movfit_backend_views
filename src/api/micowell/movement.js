import request from '@/utils/request'

// 查询课程动作列表
export function listMovement(query) {
  return request({
    url: '/gymhall/movement/list',
    method: 'get',
    params: query
  })
}

// 查询课程动作详细
export function getMovement(id) {
  return request({
    url: '/gymhall/movement/' + id,
    method: 'get'
  })
}

// 新增课程动作
export function addMovement(data) {
  return request({
    url: '/gymhall/movement',
    method: 'post',
    data: data
  })
}

// 修改课程动作
export function updateMovement(data) {
  return request({
    url: '/gymhall/movement',
    method: 'put',
    data: data
  })
}

// 删除课程动作
export function delMovement(id) {
  return request({
    url: '/gymhall/movement/' + id,
    method: 'delete'
  })
}

// 导出课程动作
export function exportMovement(query) {
  return request({
    url: '/gymhall/movement/export',
    method: 'get',
    params: query
  })
}