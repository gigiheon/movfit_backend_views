import request from '@/utils/request'

// 查询基本规则列表
export function listRule(query) {
  return request({
    url: '/gymhall/basicsrule/list',
    method: 'get',
    params: query
  })
}

// 查询基本规则详细
export function getRule(id) {
  return request({
    url: '/gymhall/basicsrule/' + id,
    method: 'get'
  })
}

// 新增基本规则
export function addRule(data) {
  return request({
    url: '/gymhall/basicsrule',
    method: 'post',
    data: data
  })
}

// 修改基本规则
export function updateRule(data) {
  return request({
    url: '/gymhall/basicsrule',
    method: 'put',
    data: data
  })
}

// 删除基本规则
export function delRule(id) {
  return request({
    url: '/gymhall/basicsrule/' + id,
    method: 'delete'
  })
}

// 导出基本规则
export function exportRule(query) {
  return request({
    url: '/gymhall/basicsrule/export',
    method: 'get',
    params: query
  })
}