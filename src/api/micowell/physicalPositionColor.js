import request from '@/utils/request'

// 查询人体部位颜色值表列表
export function listPhysicalPositionColor(query) {
  return request({
    url: '/gymhall/physicalPositionColor/list',
    method: 'get',
    params: query
  })
}

// 查询人体部位颜色值表详细
export function getPhysicalPositionColor(id) {
  return request({
    url: '/gymhall/physicalPositionColor/' + id,
    method: 'get'
  })
}

// 新增人体部位颜色值表
export function addPhysicalPositionColor(data) {
  return request({
    url: '/gymhall/physicalPositionColor',
    method: 'post',
    data: data
  })
}

// 修改人体部位颜色值表
export function updatePhysicalPositionColor(data) {
  return request({
    url: '/gymhall/physicalPositionColor',
    method: 'put',
    data: data
  })
}

// 删除人体部位颜色值表
export function delPhysicalPositionColor(id) {
  return request({
    url: '/gymhall/physicalPositionColor/' + id,
    method: 'delete'
  })
}

// 导出人体部位颜色值表
export function exportPhysicalPositionColor(query) {
  return request({
    url: '/gymhall/physicalPositionColor/export',
    method: 'get',
    params: query
  })
}