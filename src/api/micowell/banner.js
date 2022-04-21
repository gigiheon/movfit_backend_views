import request from '@/utils/request'

// 查询App主题列表
export function listBanner(query) {
  return request({
    url: '/gymhall/banner/list',
    method: 'get',
    params: query
  })
}

// 查询App主题详细
export function getBanner(id) {
  return request({
    url: '/gymhall/banner/' + id,
    method: 'get'
  })
}

// 新增App主题
export function addBanner(data) {
  return request({
    url: '/gymhall/banner',
    method: 'post',
    data: data
  })
}

// 修改App主题
export function updateBanner(data) {
  return request({
    url: '/gymhall/banner',
    method: 'put',
    data: data
  })
}

// 删除App主题
export function delBanner(id) {
  return request({
    url: '/gymhall/banner/' + id,
    method: 'delete'
  })
}

// 导出App主题
export function exportBanner(query) {
  return request({
    url: '/gymhall/banner/export',
    method: 'get',
    params: query
  })
}