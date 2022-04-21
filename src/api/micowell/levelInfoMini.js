import request from '@/utils/request'

// 查询levelInfoMini列表
export function listLevelInfoMini(query) {
  return request({
    url: '/micowell/levelInfoMini/list',
    method: 'get',
    params: query
  })
}

// 查询levelInfoMini详细
export function getLevelInfoMini(id) {
  return request({
    url: '/micowell/levelInfoMini/' + id,
    method: 'get'
  })
}

// 新增levelInfoMini
export function addLevelInfoMini(data) {
  return request({
    url: '/micowell/levelInfoMini',
    method: 'post',
    data: data
  })
}

// 修改levelInfoMini
export function updateLevelInfoMini(data) {
  return request({
    url: '/micowell/levelInfoMini',
    method: 'put',
    data: data
  })
}

// 删除levelInfoMini
export function delLevelInfoMini(id) {
  return request({
    url: '/micowell/levelInfoMini/' + id,
    method: 'delete'
  })
}

// 导出levelInfoMini
export function exportLevelInfoMini(query) {
  return request({
    url: '/micowell/levelInfoMini/export',
    method: 'get',
    params: query
  })
}