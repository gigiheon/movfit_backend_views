import request from '@/utils/request'

// 查询预约健身资源列表
export function listSubscribeResources(query) {
  return request({
    url: '/micowell/subscribeResources/list',
    method: 'get',
    params: query
  })
}

// 查询预约健身资源详细
export function getSubscribeResources(resId) {
  return request({
    url: '/micowell/subscribeResources/' + resId,
    method: 'get'
  })
}

// 新增预约健身资源
export function addSubscribeResources(data) {
  return request({
    url: '/micowell/subscribeResources',
    method: 'post',
    data: data
  })
}

// 修改预约健身资源
export function updateSubscribeResources(data) {
  return request({
    url: '/micowell/subscribeResources',
    method: 'put',
    data: data
  })
}

// 删除预约健身资源
export function delSubscribeResources(resId) {
  return request({
    url: '/micowell/subscribeResources/' + resId,
    method: 'delete'
  })
}

// 导出预约健身资源
export function exportSubscribeResources(query) {
  return request({
    url: '/micowell/subscribeResources/export',
    method: 'get',
    params: query
  })
}