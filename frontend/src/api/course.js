import api from './index'

// 获取所有课程列表
export const getCourseList = () => {
  return api.get('/courses/list')
}

// 获取课程详情
export const getCourseDetail = (id) => {
  return api.get(`/courses/${id}`)
}

// 搜索课程
export const searchCourses = (name) => {
  return api.get(`/courses/search?name=${name}`)
}

// 添加课程
export const addCourse = (data) => {
  return api.post('/courses/add', data)
}

// 更新课程
export const updateCourse = (id, data) => {
  return api.put(`/courses/${id}`, data)
}

// 删除课程
export const deleteCourse = (id) => {
  return api.delete(`/courses/${id}`)
}

// 获取课程统计数据
export const getCourseStats = () => {
  return api.get('/courses/stats')
}

// 获取分类课程
export const getCoursesByCategory = (category) => {
  return api.get(`/courses/category/${category}`)
}

// 获取难度课程
export const getCoursesByDifficulty = (difficulty) => {
  return api.get(`/courses/difficulty/${difficulty}`)
}