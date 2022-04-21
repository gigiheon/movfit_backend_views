import request from '@/utils/request'

// 查询健身体验馆列表
export function listGymhall(query) {
  return request({
    url: '/micowell/gymhall/list',
    method: 'get',
    params: query
  })
}

// 查询健身体验馆详细
export function getGymhall(ghId) {
  return request({
    url: '/micowell/gymhall/' + ghId,
    method: 'get'
  })
}

// 新增健身体验馆
export function addGymhall(data) {
  return request({
    url: '/micowell/gymhall',
    method: 'post',
    data: data
  })
}

// 修改健身体验馆
export function updateGymhall(data) {
  return request({
    url: '/micowell/gymhall',
    method: 'put',
    data: data
  })
}

// 删除健身体验馆
export function delGymhall(ghId) {
  return request({
    url: '/micowell/gymhall/' + ghId,
    method: 'delete'
  })
}

// 导出健身体验馆
export function exportGymhall(query) {
  return request({
    url: '/micowell/gymhall/export',
    method: 'get',
    params: query
  })
}