import request from '@/utils/request'

// 查询课程动作列表
export function listCurriculumAction(query) {
  return request({
    url: '/gymhall/curriculumAction/list',
    method: 'get',
    params: query
  })
}

// 查询课程动作详细
export function getCurriculumAction(id) {
  return request({
    url: '/gymhall/curriculumAction/' + id,
    method: 'get'
  })
}

// 新增课程动作
export function addCurriculumAction(data) {
  return request({
    url: '/gymhall/curriculumAction',
    method: 'post',
    data: data
  })
}

// 修改课程动作
export function updateCurriculumAction(data) {
  return request({
    url: '/gymhall/curriculumAction',
    method: 'put',
    data: data
  })
}

// 删除课程动作
export function delCurriculumAction(id) {
  return request({
    url: '/gymhall/curriculumAction/' + id,
    method: 'delete'
  })
}

// 导出课程动作
export function exportCurriculumAction(query) {
  return request({
    url: '/gymhall/curriculumAction/export',
    method: 'get',
    params: query
  })
}