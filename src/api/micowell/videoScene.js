import request from '@/utils/request'

// 查询实景视频列表
export function listScene(query) {
  return request({
    url: '/gymhall/scene/list',
    method: 'get',
    params: query
  })
}

// 查询实景视频详细
export function getScene(id) {
  return request({
    url: '/gymhall/scene/' + id,
    method: 'get'
  })
}

// 新增实景视频
export function addScene(data) {
  return request({
    url: '/gymhall/scene',
    method: 'post',
    data: data
  })
}

// 修改实景视频
export function updateScene(data) {
  return request({
    url: '/gymhall/scene',
    method: 'put',
    data: data
  })
}

// 删除实景视频
export function delScene(id) {
  return request({
    url: '/gymhall/scene/' + id,
    method: 'delete'
  })
}

// 导出实景视频
export function exportScene(query) {
  return request({
    url: '/gymhall/scene/export',
    method: 'get',
    params: query
  })
}