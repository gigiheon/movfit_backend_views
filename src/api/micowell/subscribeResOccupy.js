import request from '@/utils/request'

// 查询预约资源占用列表
export function listSubscribeResOccupy(query) {
  return request({
    url: '/micowell/subscribeResOccupy/list',
    method: 'get',
    params: query
  })
}

// 查询预约资源占用详细
export function getSubscribeResOccupy(occupyId) {
  return request({
    url: '/micowell/subscribeResOccupy/' + occupyId,
    method: 'get'
  })
}

// 新增预约资源占用
export function addSubscribeResOccupy(data) {
  return request({
    url: '/micowell/subscribeResOccupy',
    method: 'post',
    data: data
  })
}

// 修改预约资源占用
export function updateSubscribeResOccupy(data) {
  return request({
    url: '/micowell/subscribeResOccupy',
    method: 'put',
    data: data
  })
}

// 删除预约资源占用
export function delSubscribeResOccupy(occupyId) {
  return request({
    url: '/micowell/subscribeResOccupy/' + occupyId,
    method: 'delete'
  })
}

// 导出预约资源占用
export function exportSubscribeResOccupy(query) {
  return request({
    url: '/micowell/subscribeResOccupy/export',
    method: 'get',
    params: query
  })
}