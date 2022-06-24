import request from '@/utils/request'

// 查询计划目录列表
export function listCurriculumCatalog(query) {
  return request({
    url: '/gymhall/curriculumCatalog/list',
    method: 'get',
    params: query
  })
}

// 查询计划目录详细
export function getCurriculumCatalog(id) {
  return request({
    url: '/gymhall/curriculumCatalog/' + id,
    method: 'get'
  })
}

// 新增计划目录
export function addCurriculumCatalog(data) {
  return request({
    url: '/gymhall/curriculumCatalog',
    method: 'post',
    data: data
  })
}

// 修改计划目录
export function updateCurriculumCatalog(data) {
  return request({
    url: '/gymhall/curriculumCatalog',
    method: 'put',
    data: data
  })
}

// 删除计划目录
export function delCurriculumCatalog(id) {
  return request({
    url: '/gymhall/curriculumCatalog/' + id,
    method: 'delete'
  })
}

// 导出计划目录
export function exportCurriculumCatalog(query) {
  return request({
    url: '/gymhall/curriculumCatalog/export',
    method: 'get',
    params: query
  })
}