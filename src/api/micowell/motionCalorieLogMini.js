import request from '@/utils/request'

// 查询消耗日志列表
export function listMotionCalorieLogMini(query) {
  return request({
    url: '/micowell/motionCalorieLogMini/list',
    method: 'get',
    params: query
  })
}

// 查询消耗日志详细
export function getMotionCalorieLogMini(id) {
  return request({
    url: '/micowell/motionCalorieLogMini/' + id,
    method: 'get'
  })
}

// 新增消耗日志
export function addMotionCalorieLogMini(data) {
  return request({
    url: '/micowell/motionCalorieLogMini',
    method: 'post',
    data: data
  })
}

// 修改消耗日志
export function updateMotionCalorieLogMini(data) {
  return request({
    url: '/micowell/motionCalorieLogMini',
    method: 'put',
    data: data
  })
}

// 删除消耗日志
export function delMotionCalorieLogMini(id) {
  return request({
    url: '/micowell/motionCalorieLogMini/' + id,
    method: 'delete'
  })
}

// 导出消耗日志
export function exportMotionCalorieLogMini(query) {
  return request({
    url: '/micowell/motionCalorieLogMini/export',
    method: 'get',
    params: query
  })
}