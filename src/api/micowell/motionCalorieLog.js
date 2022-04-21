import request from '@/utils/request'

// 查询动作效果列表
export function listLog(query) {
  return request({
    url: '/gymhall/log/list',
    method: 'get',
    params: query
  })
}

// 查询动作效果详细
export function getLog(id) {
  return request({
    url: '/gymhall/log/' + id,
    method: 'get'
  })
}

// 新增动作效果
export function addLog(data) {
  return request({
    url: '/gymhall/log',
    method: 'post',
    data: data
  })
}

// 修改动作效果
export function updateLog(data) {
  return request({
    url: '/gymhall/log',
    method: 'put',
    data: data
  })
}

// 删除动作效果
export function delLog(id) {
  return request({
    url: '/gymhall/log/' + id,
    method: 'delete'
  })
}

// 导出动作效果
export function exportLog(query) {
  return request({
    url: '/gymhall/log/export',
    method: 'get',
    params: query
  })
}