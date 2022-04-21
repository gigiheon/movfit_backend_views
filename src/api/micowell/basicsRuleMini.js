import request from '@/utils/request'

// 查询便携式基础规则列表
export function listBasicsRuleMini(query) {
  return request({
    url: '/gymhall/basicsRuleMini/list',
    method: 'get',
    params: query
  })
}

// 查询便携式基础规则详细
export function getBasicsRuleMini(id) {
  return request({
    url: '/gymhall/basicsRuleMini/' + id,
    method: 'get'
  })
}

// 新增便携式基础规则
export function addBasicsRuleMini(data) {
  return request({
    url: '/gymhall/basicsRuleMini',
    method: 'post',
    data: data
  })
}

// 修改便携式基础规则
export function updateBasicsRuleMini(data) {
  return request({
    url: '/gymhall/basicsRuleMini',
    method: 'put',
    data: data
  })
}

// 删除便携式基础规则
export function delBasicsRuleMini(id) {
  return request({
    url: '/gymhall/basicsRuleMini/' + id,
    method: 'delete'
  })
}

// 导出便携式基础规则
export function exportBasicsRuleMini(query) {
  return request({
    url: '/gymhall/basicsRuleMini/export',
    method: 'get',
    params: query
  })
}