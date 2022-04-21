import request from '@/utils/request'

// 查询课程列表
export function listCurriculum(query) {
  return request({
    url: '/gymhall/curriculum/list',
    method: 'get',
    params: query
  })
}

// 查询课程详细
export function getCurriculum(id) {
  return request({
    url: '/gymhall/curriculum/' + id,
    method: 'get'
  })
}

// 新增课程
export function addCurriculum(data) {
  return request({
    url: '/gymhall/curriculum',
    method: 'post',
    data: data
  })
}

// 修改课程
export function updateCurriculum(data) {
  return request({
    url: '/gymhall/curriculum',
    method: 'put',
    data: data
  })
}

// 删除课程
export function delCurriculum(id) {
  return request({
    url: '/gymhall/curriculum/' + id,
    method: 'delete'
  })
}

// 导出课程
export function exportCurriculum(query) {
  return request({
    url: '/gymhall/curriculum/export',
    method: 'get',
    params: query
  })
}