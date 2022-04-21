import request from '@/utils/request'

// 查询锻炼分类列表
export function listExerciseCategory(query) {
  return request({
    url: '/gymhall/exerciseCategory/list',
    method: 'get',
    params: query
  })
}

// 查询锻炼分类详细
export function getExerciseCategory(id) {
  return request({
    url: '/gymhall/exerciseCategory/' + id,
    method: 'get'
  })
}

// 查询辅助模式
export function getAuxiliaryCategory() {
  return request({
    url: '/gymhall/exerciseCategory/queryAuxiliary',
    method: 'get'
  })
}

// 新增锻炼分类
export function addExerciseCategory(data) {
  return request({
    url: '/gymhall/exerciseCategory',
    method: 'post',
    data: data
  })
}

// 修改锻炼分类
export function updateExerciseCategory(data) {
  return request({
    url: '/gymhall/exerciseCategory',
    method: 'put',
    data: data
  })
}

// 删除锻炼分类
export function delExerciseCategory(id) {
  return request({
    url: '/gymhall/exerciseCategory/' + id,
    method: 'delete'
  })
}

// 导出锻炼分类
export function exportExerciseCategory(query) {
  return request({
    url: '/gymhall/exerciseCategory/export',
    method: 'get',
    params: query
  })
}