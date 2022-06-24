import request from '@/utils/request'

// 查询计划周期列表
export function listCurriculumDay(query) {
  return request({
    url: '/gymhall/curriculumDay/list',
    method: 'get',
    params: query
  })
}

// 查询计划周期详细
export function getCurriculumDay(id) {
  return request({
    url: '/gymhall/curriculumDay/' + id,
    method: 'get'
  })
}

// 新增计划周期
export function addCurriculumDay(data) {
  return request({
    url: '/gymhall/curriculumDay',
    method: 'post',
    data: data
  })
}

// 修改计划周期
export function updateCurriculumDay(data) {
  return request({
    url: '/gymhall/curriculumDay',
    method: 'put',
    data: data
  })
}

// 删除计划周期
export function delCurriculumDay(id) {
  return request({
    url: '/gymhall/curriculumDay/' + id,
    method: 'delete'
  })
}

// 导出计划周期
export function exportCurriculumDay(query) {
  return request({
    url: '/gymhall/curriculumDay/export',
    method: 'get',
    params: query
  })
}