import request from '@/utils/request'

// 查询体验馆锻炼记录列表
export function listExerciseRecord(query) {
  return request({
    url: '/micowell/exerciseRecord/list',
    method: 'get',
    params: query
  })
}

// 查询体验馆锻炼记录详细
export function getExerciseRecord(exerciseId) {
  return request({
    url: '/micowell/exerciseRecord/' + exerciseId,
    method: 'get'
  })
}

// 新增体验馆锻炼记录
export function addExerciseRecord(data) {
  return request({
    url: '/micowell/exerciseRecord',
    method: 'post',
    data: data
  })
}

// 修改体验馆锻炼记录
export function updateExerciseRecord(data) {
  return request({
    url: '/micowell/exerciseRecord',
    method: 'put',
    data: data
  })
}

// 删除体验馆锻炼记录
export function delExerciseRecord(exerciseId) {
  return request({
    url: '/micowell/exerciseRecord/' + exerciseId,
    method: 'delete'
  })
}

// 导出体验馆锻炼记录
export function exportExerciseRecord(query) {
  return request({
    url: '/micowell/exerciseRecord/export',
    method: 'get',
    params: query
  })
}