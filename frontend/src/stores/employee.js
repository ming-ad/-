import { defineStore } from 'pinia'
import {
  getEmployeeList,
  getEmployeeDetail,
  searchEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployeeStats,
  getEmployeeRankings,
  getDepartmentStats
} from '../api/employee'

export const useEmployeeStore = defineStore('employee', {
  state: () => ({
    employees: [],
    currentEmployee: null,
    stats: null,
    rankings: [],
    departmentStats: {},
    loading: false,
    error: null
  }),

  getters: {
    employeeCount: (state) => state.employees.length,
    activeEmployeeCount: (state) => state.employees.filter(emp => emp.active).length
  },

  actions: {
    async fetchEmployees() {
      this.loading = true
      this.error = null
      try {
        const response = await getEmployeeList()
        if (response.data.code === 200) {
          this.employees = response.data.data
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '获取员工列表失败'
        console.error('Fetch employees error:', error)
      } finally {
        this.loading = false
      }
    },

    async fetchEmployeeDetail(id) {
      this.loading = true
      this.error = null
      try {
        const response = await getEmployeeDetail(id)
        if (response.data.code === 200) {
          this.currentEmployee = response.data.data
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '获取员工详情失败'
        console.error('Fetch employee detail error:', error)
      } finally {
        this.loading = false
      }
    },

    async searchEmployee(name) {
      this.loading = true
      this.error = null
      try {
        const response = await searchEmployees(name)
        if (response.data.code === 200) {
          this.employees = response.data.data
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '搜索员工失败'
        console.error('Search employees error:', error)
      } finally {
        this.loading = false
      }
    },

    async addNewEmployee(employeeData) {
      this.loading = true
      this.error = null
      try {
        const response = await addEmployee(employeeData)
        if (response.data.code === 200) {
          this.employees.push(response.data.data)
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '添加员工失败'
        console.error('Add employee error:', error)
      } finally {
        this.loading = false
      }
    },

    async updateExistingEmployee(id, employeeData) {
      this.loading = true
      this.error = null
      try {
        const response = await updateEmployee(id, employeeData)
        if (response.data.code === 200) {
          const index = this.employees.findIndex(emp => emp.id === id)
          if (index !== -1) {
            this.employees[index] = response.data.data
          }
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '更新员工失败'
        console.error('Update employee error:', error)
      } finally {
        this.loading = false
      }
    },

    async deleteExistingEmployee(id) {
      this.loading = true
      this.error = null
      try {
        const response = await deleteEmployee(id)
        if (response.data.code === 200) {
          this.employees = this.employees.filter(emp => emp.id !== id)
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '删除员工失败'
        console.error('Delete employee error:', error)
      } finally {
        this.loading = false
      }
    },

    async fetchEmployeeStats() {
      this.loading = true
      this.error = null
      try {
        const response = await getEmployeeStats()
        if (response.data.code === 200) {
          this.stats = response.data.data
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '获取员工统计数据失败'
        console.error('Fetch employee stats error:', error)
      } finally {
        this.loading = false
      }
    },

    async fetchEmployeeRankings() {
      this.loading = true
      this.error = null
      try {
        const response = await getEmployeeRankings()
        if (response.data.code === 200) {
          this.rankings = response.data.data
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '获取员工排行榜失败'
        console.error('Fetch employee rankings error:', error)
      } finally {
        this.loading = false
      }
    },

    async fetchDepartmentStats() {
      this.loading = true
      this.error = null
      try {
        const response = await getDepartmentStats()
        if (response.data.code === 200) {
          this.departmentStats = response.data.data
        } else {
          this.error = response.data.message
        }
      } catch (error) {
        this.error = '获取部门统计数据失败'
        console.error('Fetch department stats error:', error)
      } finally {
        this.loading = false
      }
    },

    clearError() {
      this.error = null
    }
  }
})