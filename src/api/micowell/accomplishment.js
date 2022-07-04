import request from '@/utils/request'

// 查询成就列表
export function listAccomplishment(query) {
  return request({
    url: '/gymhall/accomplishment/list',
    method: 'get',
    params: query
  })
}

// 查询成就详细
export function getAccomplishment(id) {
  return request({
    url: '/gymhall/accomplishment/' + id,
    method: 'get'
  })
}

// 新增成就
export function addAccomplishment(data) {
  return request({
    url: '/gymhall/accomplishment',
    method: 'post',
    data: data
  })
}

// 修改成就
export function updateAccomplishment(data) {
  return request({
    url: '/gymhall/accomplishment',
    method: 'put',
    data: data
  })
}

// 删除成就
export function delAccomplishment(id) {
  return request({
    url: '/gymhall/accomplishment/' + id,
    method: 'delete'
  })
}

// 导出成就
export function exportAccomplishment(query) {
  return request({
    url: '/gymhall/accomplishment/export',
    method: 'get',
    params: query
  })
}