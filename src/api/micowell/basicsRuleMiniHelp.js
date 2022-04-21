import request from '@/utils/request'

// 查询便携式帮助中心列表
export function listBasicsRuleMiniHelp(query) {
  return request({
    url: '/gymhall/basicsRuleMiniHelp/list',
    method: 'get',
    params: query
  })
}

// 查询便携式帮助中心详细
export function getBasicsRuleMiniHelp(id) {
  return request({
    url: '/gymhall/basicsRuleMiniHelp/' + id,
    method: 'get'
  })
}

// 新增便携式帮助中心
export function addBasicsRuleMiniHelp(data) {
  return request({
    url: '/gymhall/basicsRuleMiniHelp',
    method: 'post',
    data: data
  })
}

// 修改便携式帮助中心
export function updateBasicsRuleMiniHelp(data) {
  return request({
    url: '/gymhall/basicsRuleMiniHelp',
    method: 'put',
    data: data
  })
}

// 删除便携式帮助中心
export function delBasicsRuleMiniHelp(id) {
  return request({
    url: '/gymhall/basicsRuleMiniHelp/' + id,
    method: 'delete'
  })
}

// 导出便携式帮助中心
export function exportBasicsRuleMiniHelp(query) {
  return request({
    url: '/gymhall/basicsRuleMiniHelp/export',
    method: 'get',
    params: query
  })
}