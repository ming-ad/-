import { defineStore } from 'pinia'
import {
  getCourseList,
  getCourseDetail,
  searchCourses,
  addCourse,
  updateCourse,
  deleteCourse,
  getCourseStats,
  getCoursesByCategory,
  getCoursesByDifficulty
} from '../api/course'

export const useCourseStore = defineStore('course', {
  state: () => ({
    courses: [],
    currentCourse: null,
    stats: null,
    loading: false,
    error: null
  }),

  getters: {
    courseCount: (state) => state.courses.length,
    averageCompletionRate: (state) => {
      if (state.courses.length === 0) return 0
      const total = state.courses.reduce((sum, course) =>
        sum + (course.completionRate || 0), 0)
      return total / state.courses.length
    }
  },

  actions: {
    async fetchCourses() {
      this.loading = true
      this.error = null
      try {
        const response = await getCourseList()
        if (response.data.code === 200) {
          this.courses = response.data.data
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '获取课程列表失败'
        console.error('Fetch courses error:', error)
      } finally {
        this.loading = false
      }
    },

    async fetchCourseDetail(id) {
      this.loading = true
      this.error = null
      try {
        const response = await getCourseDetail(id)
        if (response.data.code === 200) {
          this.currentCourse = response.data.data
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '获取课程详情失败'
        console.error('Fetch course detail error:', error)
      } finally {
        this.loading = false
      }
    },

    async searchCourse(name) {
      this.loading = true
      this.error = null
      try {
        const response = await searchCourses(name)
        if (response.data.code === 200) {
          this.courses = response.data.data
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '搜索课程失败'
        console.error('Search courses error:', error)
      } finally {
        this.loading = false
      }
    },

    async addNewCourse(courseData) {
      this.loading = true
      this.error = null
      try {
        const response = await addCourse(courseData)
        if (response.data.code === 200) {
          this.courses.push(response.data.data)
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '添加课程失败'
        console.error('Add course error:', error)
      } finally {
        this.loading = false
      }
    },

    async updateExistingCourse(id, courseData) {
      this.loading = true
      this.error = null
      try {
        const response = await updateCourse(id, courseData)
        if (response.data.code === 200) {
          const index = this.courses.findIndex(course => course.id === id)
          if (index !== -1) {
            this.courses[index] = response.data.data
          }
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '更新课程失败'
        console.error('Update course error:', error)
      } finally {
        this.loading = false
      }
    },

    async deleteExistingCourse(id) {
      this.loading = true
      this.error = null
      try {
        const response = await deleteCourse(id)
        if (response.data.code === 200) {
          this.courses = this.courses.filter(course => course.id !== id)
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '删除课程失败'
        console.error('Delete course error:', error)
      } finally {
        this.loading = false
      }
    },

    async fetchCourseStats() {
      this.loading = true
      this.error = null
      try {
        const response = await getCourseStats()
        if (response.data.code === 200) {
          this.stats = response.data.data
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '获取课程统计数据失败'
        console.error('Fetch course stats error:', error)
      } finally {
        this.loading = false
      }
    },

    async fetchCoursesByCategory(category) {
      this.loading = true
      this.error = null
      try {
        const response = await getCoursesByCategory(category)
        if (response.data.code === 200) {
          this.courses = response.data.data
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '获取分类课程失败'
        console.error('Fetch courses by category error:', error)
      } finally {
        this.loading = false
      }
    },

    async fetchCoursesByDifficulty(difficulty) {
      this.loading = true
      this.error = null
      try {
        const response = await getCoursesByDifficulty(difficulty)
        if (response.data.code === 200) {
          this.courses = response.data.data
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '获取难度课程失败'
        console.error('Fetch courses by difficulty error:', error)
      } finally {
        this.loading = false
      }
    },

    clearError() {
      this.error = null
    }
  }
})