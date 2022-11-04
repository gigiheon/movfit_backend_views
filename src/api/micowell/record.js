import request from '@/utils/request'

// 查询测试记录列表
export function listRecord(query) {
  return request({
    url: '/gymhall/record/list',
    method: 'get',
    params: query
  })
}

// 查询测试记录详细
export function getRecord(id) {
  return request({
    url: '/gymhall/record/' + id,
    method: 'get'
  })
}

// 新增测试记录
export function addRecord(data) {
  return request({
    url: '/gymhall/record',
    method: 'post',
    data: data
  })
}

// 修改测试记录
export function updateRecord(data) {
  return request({
    url: '/gymhall/record',
    method: 'put',
    data: data
  })
}

// 删除测试记录
export function delRecord(id) {
  return request({
    url: '/gymhall/record/' + id,
    method: 'delete'
  })
}

// 导出测试记录
export function exportRecord(query) {
  return request({
    url: '/gymhall/record/export',
    method: 'get',
    params: query
  })
}