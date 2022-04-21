import request from '@/utils/request'

// 查询设备预约维修列表
export function listIotRepair(query) {
  return request({
    url: '/micowell/iotRepair/list',
    method: 'get',
    params: query
  })
}

// 查询设备预约维修详细
export function getIotRepair(repairId) {
  return request({
    url: '/micowell/iotRepair/' + repairId,
    method: 'get'
  })
}

// 新增设备预约维修
export function addIotRepair(data) {
  return request({
    url: '/micowell/iotRepair',
    method: 'post',
    data: data
  })
}

// 修改设备预约维修
export function updateIotRepair(data) {
  return request({
    url: '/micowell/iotRepair',
    method: 'put',
    data: data
  })
}

// 删除设备预约维修
export function delIotRepair(repairId) {
  return request({
    url: '/micowell/iotRepair/' + repairId,
    method: 'delete'
  })
}

// 导出设备预约维修
export function exportIotRepair(query) {
  return request({
    url: '/micowell/iotRepair/export',
    method: 'get',
    params: query
  })
}