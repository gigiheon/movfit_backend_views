import request from '@/utils/request'

// 查询体验馆消息中心列表
export function listMessage(query) {
  return request({
    url: '/micowell/message/list',
    method: 'get',
    params: query
  })
}

// 查询体验馆消息中心详细
export function getMessage(messageId) {
  return request({
    url: '/micowell/message/' + messageId,
    method: 'get'
  })
}

// 新增体验馆消息中心
export function addMessage(data) {
  return request({
    url: '/micowell/message',
    method: 'post',
    data: data
  })
}

// 修改体验馆消息中心
export function updateMessage(data) {
  return request({
    url: '/micowell/message',
    method: 'put',
    data: data
  })
}

// 删除体验馆消息中心
export function delMessage(messageId) {
  return request({
    url: '/micowell/message/' + messageId,
    method: 'delete'
  })
}

// 导出体验馆消息中心
export function exportMessage(query) {
  return request({
    url: '/micowell/message/export',
    method: 'get',
    params: query
  })
}