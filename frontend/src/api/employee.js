import api from './index'

// 获取所有员工列表
export const getEmployeeList = () => {
  return api.get('/employees/list')
}

// 获取员工详情
export const getEmployeeDetail = (id) => {
  return api.get(`/employees/${id}`)
}

// 搜索员工
export const searchEmployees = (name) => {
  return api.get(`/employees/search?name=${name}`)
}

// 添加员工
export const addEmployee = (data) => {
  return api.post('/employees/add', data)
}

// 更新员工
export const updateEmployee = (id, data) => {
  return api.put(`/employees/${id}`, data)
}

// 删除员工
export const deleteEmployee = (id) => {
  return api.delete(`/employees/${id}`)
}

// 获取员工统计数据
export const getEmployeeStats = () => {
  return api.get('/employees/stats')
}

// 获取员工学习排行榜
export const getEmployeeRankings = () => {
  return api.get('/employees/rankings')
}

// 获取部门统计数据
export const getDepartmentStats = () => {
  return api.get('/employees/department-stats')
}