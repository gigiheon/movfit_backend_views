import request from '@/utils/request'

// 查询目标成就列表
export function listAchievement(query) {
  return request({
    url: '/gymhall/achievement/list',
    method: 'get',
    params: query
  })
}

// 查询目标成就详细
export function getAchievement(id) {
  return request({
    url: '/gymhall/achievement/' + id,
    method: 'get'
  })
}

// 新增目标成就
export function addAchievement(data) {
  return request({
    url: '/gymhall/achievement',
    method: 'post',
    data: data
  })
}

// 修改目标成就
export function updateAchievement(data) {
  return request({
    url: '/gymhall/achievement',
    method: 'put',
    data: data
  })
}

// 删除目标成就
export function delAchievement(id) {
  return request({
    url: '/gymhall/achievement/' + id,
    method: 'delete'
  })
}

// 导出目标成就
export function exportAchievement(query) {
  return request({
    url: '/gymhall/achievement/export',
    method: 'get',
    params: query
  })
}