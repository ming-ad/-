# H5学习进度管理系统实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 创建一个使用Vue 3 + Vite技术栈、支持暗黑模式的H5学习进度管理系统，与Spring Boot后端系统对接，实现员工管理、课程管理、数据统计和学习进度追踪功能。

**Architecture:** 采用前后端分离架构，前端使用Vue 3 + Vite + Vue Router 4 + Pinia，UI组件库使用Vant 4（支持暗黑模式），HTTP客户端使用Axios。项目使用模块化开发，各个功能模块独立封装，通过API与后端Spring Boot系统对接。

**Tech Stack:** Vue 3, Vite 4, Vue Router 4, Pinia, Vant 4, Axios, CSS3

---

## 项目结构

```
frontend/
├── src/
│   ├── api/                  # API请求模块
│   │   ├── employee.js       # 员工相关API
│   │   ├── course.js         # 课程相关API
│   │   └── index.js          # API配置
│   ├── assets/               # 静态资源
│   │   ├── css/              # 样式文件
│   │   │   ├── global.css    # 全局样式
│   │   │   └── variables.css # 变量定义
│   │   └── images/           # 图片资源
│   ├── components/           # 通用组件
│   │   ├── Card.vue          # 卡片组件
│   │   ├── SearchBar.vue     # 搜索栏组件
│   │   └── Loading.vue       # 加载组件
│   ├── views/                # 页面组件
│   │   ├── Employee/         # 员工管理模块
│   │   │   ├── List.vue      # 员工列表
│   │   │   ├── Detail.vue    # 员工详情
│   │   │   ├── Add.vue       # 添加员工
│   │   │   └── Edit.vue      # 编辑员工
│   │   ├── Course/           # 课程管理模块
│   │   │   ├── List.vue      # 课程列表
│   │   │   ├── Detail.vue    # 课程详情
│   │   │   ├── Add.vue       # 添加课程
│   │   │   └── Edit.vue      # 编辑课程
│   │   ├── Stats/            # 统计数据模块
│   │   │   ├── EmployeeStats.vue  # 员工统计
│   │   │   └── CourseStats.vue    # 课程统计
│   │   └── Rank/             # 排行榜模块
│   │       └── EmployeeRank.vue   # 员工学习进度排行
│   ├── stores/               # 状态管理
│   │   ├── employee.js       # 员工状态
│   │   └── course.js         # 课程状态
│   ├── router/               # 路由配置
│   │   └── index.js          # 路由定义
│   ├── utils/                # 工具函数
│   │   ├── request.js        # 请求拦截器
│   │   └── storage.js        # 本地存储
│   ├── App.vue               # 根组件
│   └── main.js               # 入口文件
├── public/                   # 公共资源
├── package.json              # 项目配置
├── vite.config.js            # Vite配置
└── index.html                # 入口HTML
```

---

## 任务分解

### 任务1: 项目基础配置
**Files:**
- 修改: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/vite.config.js`
- 修改: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/package.json`
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/api/index.js`
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/utils/request.js`

- [ ] **Step 1: 配置Vite端口**
```javascript
// vite.config.js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080/learning-progress',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
```

- [ ] **Step 2: 配置API基础地址**
```javascript
// src/api/index.js
import axios from 'axios'

const API_BASE_URL = import.meta.env.MODE === 'development' 
  ? '/api' 
  : 'http://localhost:8080/learning-progress/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000
})

export default api
```

- [ ] **Step 3: 配置请求拦截器**
```javascript
// src/utils/request.js
import api from '../api'

// 请求拦截器
api.interceptors.request.use(
  config => {
    // 可以在这里添加token等认证信息
    console.log('请求拦截:', config)
    return config
  },
  error => {
    console.error('请求错误:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  response => {
    console.log('响应拦截:', response)
    return response
  },
  error => {
    console.error('响应错误:', error)
    return Promise.reject(error)
  }
)

export default api
```

- [ ] **Step 4: 测试配置**
```bash
cd d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend
npm run dev
```
预期结果: 项目在http://localhost:3000启动成功

- [ ] **Step 5: 提交更改**
```bash
git add frontend/vite.config.js frontend/src/api/index.js frontend/src/utils/request.js
git commit -m "feat: 配置项目基础API和请求拦截器"
```

---

### 任务2: 路由配置
**Files:**
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/router/index.js`
- 修改: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/main.js`

- [ ] **Step 1: 创建路由配置文件**
```javascript
// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/employees'
  },
  {
    path: '/employees',
    name: 'EmployeeList',
    component: () => import('../views/Employee/List.vue'),
    meta: { title: '员工管理' }
  },
  {
    path: '/employees/:id',
    name: 'EmployeeDetail',
    component: () => import('../views/Employee/Detail.vue'),
    meta: { title: '员工详情' }
  },
  {
    path: '/employees/add',
    name: 'EmployeeAdd',
    component: () => import('../views/Employee/Add.vue'),
    meta: { title: '添加员工' }
  },
  {
    path: '/employees/edit/:id',
    name: 'EmployeeEdit',
    component: () => import('../views/Employee/Edit.vue'),
    meta: { title: '编辑员工' }
  },
  {
    path: '/courses',
    name: 'CourseList',
    component: () => import('../views/Course/List.vue'),
    meta: { title: '课程管理' }
  },
  {
    path: '/courses/:id',
    name: 'CourseDetail',
    component: () => import('../views/Course/Detail.vue'),
    meta: { title: '课程详情' }
  },
  {
    path: '/courses/add',
    name: 'CourseAdd',
    component: () => import('../views/Course/Add.vue'),
    meta: { title: '添加课程' }
  },
  {
    path: '/courses/edit/:id',
    name: 'CourseEdit',
    component: () => import('../views/Course/Edit.vue'),
    meta: { title: '编辑课程' }
  },
  {
    path: '/stats/employees',
    name: 'EmployeeStats',
    component: () => import('../views/Stats/EmployeeStats.vue'),
    meta: { title: '员工统计' }
  },
  {
    path: '/stats/courses',
    name: 'CourseStats',
    component: () => import('../views/Stats/CourseStats.vue'),
    meta: { title: '课程统计' }
  },
  {
    path: '/rank/employees',
    name: 'EmployeeRank',
    component: () => import('../views/Rank/EmployeeRank.vue'),
    meta: { title: '学习排行榜' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由导航守卫
router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = to.meta.title
  }
  next()
})

export default router
```

- [ ] **Step 2: 在main.js中配置路由**
```javascript
// src/main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import 'vant/lib/index.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
```

- [ ] **Step 3: 创建App.vue根组件**
```vue
<!-- src/App.vue -->
<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup>
// 根组件
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  min-height: 100vh;
  background-color: #f5f5f5;
}
</style>
```

- [ ] **Step 4: 提交更改**
```bash
git add frontend/src/router/index.js frontend/src/main.js frontend/src/App.vue
git commit -m "feat: 配置Vue Router路由系统"
```

---

### 任务3: 员工管理API和状态管理
**Files:**
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/api/employee.js`
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/stores/employee.js`

- [ ] **Step 1: 创建员工API模块**
```javascript
// src/api/employee.js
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
```

- [ ] **Step 2: 创建员工状态管理**
```javascript
// src/stores/employee.js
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
```

- [ ] **Step 3: 提交更改**
```bash
git add frontend/src/api/employee.js frontend/src/stores/employee.js
git commit -m "feat: 添加员工API和状态管理"
```

---

### 任务4: 课程管理API和状态管理
**Files:**
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/api/course.js`
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/stores/course.js`

- [ ] **Step 1: 创建课程API模块**
```javascript
// src/api/course.js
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
```

- [ ] **Step 2: 创建课程状态管理**
```javascript
// src/stores/course.js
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
```

- [ ] **Step 3: 提交更改**
```bash
git add frontend/src/api/course.js frontend/src/stores/course.js
git commit -m "feat: 添加课程API和状态管理"
```

---

### 任务5: 员工管理页面
**Files:**
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/views/Employee/List.vue`
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/views/Employee/Detail.vue`
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/views/Employee/Add.vue`
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/views/Employee/Edit.vue`

- [ ] **Step 1: 创建员工列表页面**
```vue
<!-- src/views/Employee/List.vue -->
<template>
  <div class="employee-list">
    <van-nav-bar 
      title="员工管理" 
      left-text="返回"
      left-arrow 
      @click-left="handleBack"
    />

    <!-- 搜索栏 -->
    <van-search 
      v-model="searchKeyword" 
      placeholder="搜索员工姓名"
      @search="handleSearch"
      @clear="handleClear"
      class="search-bar"
    />

    <!-- 加载状态 -->
    <van-loading v-if="employeeStore.loading" type="spinner" size="32px">
      加载中...
    </van-loading>

    <!-- 错误提示 -->
    <van-empty 
      v-else-if="employeeStore.error" 
      description="加载失败"
    >
      <van-button type="primary" size="small" @click="employeeStore.fetchEmployees">
        重新加载
      </van-button>
    </van-empty>

    <!-- 员工列表 -->
    <div v-else-if="employeeStore.employees.length > 0" class="employee-grid">
      <van-cell-group inset>
        <van-cell 
          v-for="employee in employeeStore.employees" 
          :key="employee.id"
          :title="employee.name"
          :label="employee.department"
          is-link
          @click="navigateToDetail(employee.id)"
        >
          <template #right-icon>
            <van-tag :type="employee.active ? 'success' : 'default'">
              {{ employee.active ? '在职' : '离职' }}
            </van-tag>
          </template>
          <template #extra>
            <div class="employee-progress">
              <van-progress 
                :percentage="employee.learningProgress || 0" 
                :stroke-width="4"
              />
            </div>
          </template>
        </van-cell>
      </van-cell-group>
    </div>

    <!-- 空状态 -->
    <van-empty 
      v-else 
      description="暂无员工数据"
    >
      <van-button type="primary" size="small" @click="navigateToAdd">
        添加员工
      </van-button>
    </van-empty>

    <!-- 底部导航 -->
    <van-tabbar v-model="activeTab" fixed>
      <van-tabbar-item to="/employees" icon="people-o">
        员工管理
      </van-tabbar-item>
      <van-tabbar-item to="/courses" icon="books-o">
        课程管理
      </van-tabbar-item>
      <van-tabbar-item to="/stats/employees" icon="stats-o">
        数据统计
      </van-tabbar-item>
      <van-tabbar-item to="/rank/employees" icon="rank-o">
        排行榜
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useEmployeeStore } from '../../stores/employee'
import { showToast } from 'vant'

const router = useRouter()
const employeeStore = useEmployeeStore()
const searchKeyword = ref('')
const activeTab = ref(0)

onMounted(() => {
  employeeStore.fetchEmployees()
})

const handleBack = () => {
  router.back()
}

const handleSearch = (value) => {
  if (value.trim()) {
    employeeStore.searchEmployee(value.trim())
  }
}

const handleClear = () => {
  employeeStore.fetchEmployees()
}

const navigateToDetail = (id) => {
  router.push(`/employees/${id}`)
}

const navigateToAdd = () => {
  router.push('/employees/add')
}
</script>

<style scoped>
.employee-list {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.search-bar {
  margin: 10px;
}

.employee-grid {
  padding: 10px;
}

.employee-progress {
  margin-top: 8px;
}
</style>
```

- [ ] **Step 2: 创建员工详情页面**
```vue
<!-- src/views/Employee/Detail.vue -->
<template>
  <div class="employee-detail">
    <van-nav-bar 
      title="员工详情" 
      left-text="返回"
      left-arrow 
      @click-left="handleBack"
    />

    <!-- 加载状态 -->
    <van-loading v-if="employeeStore.loading" type="spinner" size="32px">
      加载中...
    </van-loading>

    <!-- 员工信息 -->
    <div v-else-if="employeeStore.currentEmployee" class="employee-info">
      <van-cell-group inset>
        <van-cell title="姓名" :value="employeeStore.currentEmployee.name" />
        <van-cell title="邮箱" :value="employeeStore.currentEmployee.email" />
        <van-cell title="部门" :value="employeeStore.currentEmployee.department" />
        <van-cell 
          title="状态" 
          :value="employeeStore.currentEmployee.active ? '在职' : '离职'"
        >
          <template #icon>
            <van-tag :type="employeeStore.currentEmployee.active ? 'success' : 'default'">
              {{ employeeStore.currentEmployee.active ? '在职' : '离职' }}
            </van-tag>
          </template>
        </van-cell>
        <van-cell title="学习进度">
          <template #right-icon>
            <van-progress 
              :percentage="employeeStore.currentEmployee.learningProgress || 0" 
              :stroke-width="6"
              style="width: 150px;"
            />
          </template>
        </van-cell>
      </van-cell-group>

      <!-- 操作按钮 -->
      <div class="employee-actions">
        <van-button 
          type="primary" 
          block 
          @click="navigateToEdit"
        >
          编辑员工
        </van-button>
        <van-button 
          type="danger" 
          block 
          @click="handleDelete"
        >
          删除员工
        </van-button>
      </div>
    </div>

    <!-- 错误状态 -->
    <van-empty v-else description="获取员工详情失败" />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useEmployeeStore } from '../../stores/employee'
import { showToast, showDialog } from 'vant'

const router = useRouter()
const route = useRoute()
const employeeStore = useEmployeeStore()

onMounted(() => {
  employeeStore.fetchEmployeeDetail(route.params.id)
})

const handleBack = () => {
  router.back()
}

const navigateToEdit = () => {
  router.push(`/employees/edit/${route.params.id}`)
}

const handleDelete = async () => {
  try {
    await showDialog({
      title: '确认删除',
      message: '确定要删除此员工吗？',
      confirmButtonText: '删除',
      confirmButtonType: 'danger'
    })
    
    await employeeStore.deleteExistingEmployee(route.params.id)
    showToast('删除成功')
    router.push('/employees')
  } catch (error) {
    // 用户取消删除
  }
}
</script>

<style scoped>
.employee-detail {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 20px;
}

.employee-info {
  padding: 10px;
}

.employee-actions {
  padding: 10px;
  margin-top: 20px;
}

.employee-actions .van-button {
  margin-bottom: 10px;
}
</style>
```

- [ ] **Step 3: 创建添加员工页面**
```vue
<!-- src/views/Employee/Add.vue -->
<template>
  <div class="employee-add">
    <van-nav-bar 
      title="添加员工" 
      left-text="返回"
      left-arrow 
      @click-left="handleBack"
    />

    <van-form @submit="handleSubmit" class="add-form">
      <van-field
        v-model="employeeData.name"
        label="姓名"
        placeholder="请输入姓名"
        required
      />

      <van-field
        v-model="employeeData.email"
        label="邮箱"
        placeholder="请输入邮箱"
        type="email"
        required
      />

      <van-field
        v-model="employeeData.department"
        label="部门"
        placeholder="请输入部门"
      />

      <van-field
        v-model="employeeData.active"
        label="状态"
        placeholder="是否在职"
        type="switch"
        :active-value="true"
        :inactive-value="false"
      />

      <van-field
        v-model="employeeData.learningProgress"
        label="学习进度"
        placeholder="请输入学习进度"
        type="number"
      >
        <template #input-label>
          <span>%</span>
        </template>
      </van-field>

      <div class="form-actions">
        <van-button type="default" block @click="handleBack">
          取消
        </van-button>
        <van-button type="primary" native-type="submit" block>
          添加
        </van-button>
      </div>
    </van-form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useEmployeeStore } from '../../stores/employee'
import { showToast } from 'vant'

const router = useRouter()
const employeeStore = useEmployeeStore()
const employeeData = ref({
  name: '',
  email: '',
  department: '',
  active: true,
  learningProgress: 0
})

const handleBack = () => {
  router.back()
}

const handleSubmit = async () => {
  try {
    await employeeStore.addNewEmployee(employeeData.value)
    showToast('添加成功')
    router.push('/employees')
  } catch (error) {
    showToast('添加失败')
  }
}
</script>

<style scoped>
.employee-add {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 20px;
}

.add-form {
  padding: 10px;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.form-actions .van-button {
  flex: 1;
}
</style>
```

- [ ] **Step 4: 创建编辑员工页面**
```vue
<!-- src/views/Employee/Edit.vue -->
<template>
  <div class="employee-edit">
    <van-nav-bar 
      title="编辑员工" 
      left-text="返回"
      left-arrow 
      @click-left="handleBack"
    />

    <!-- 加载状态 -->
    <van-loading v-if="employeeStore.loading" type="spinner" size="32px">
      加载中...
    </van-loading>

    <van-form 
      v-else 
      @submit="handleSubmit" 
      class="edit-form"
    >
      <van-field
        v-model="employeeData.name"
        label="姓名"
        placeholder="请输入姓名"
        required
      />

      <van-field
        v-model="employeeData.email"
        label="邮箱"
        placeholder="请输入邮箱"
        type="email"
        required
      />

      <van-field
        v-model="employeeData.department"
        label="部门"
        placeholder="请输入部门"
      />

      <van-field
        v-model="employeeData.active"
        label="状态"
        placeholder="是否在职"
        type="switch"
        :active-value="true"
        :inactive-value="false"
      />

      <van-field
        v-model="employeeData.learningProgress"
        label="学习进度"
        placeholder="请输入学习进度"
        type="number"
      >
        <template #input-label>
          <span>%</span>
        </template>
      </van-field>

      <div class="form-actions">
        <van-button type="default" block @click="handleBack">
          取消
        </van-button>
        <van-button type="primary" native-type="submit" block>
          保存
        </van-button>
      </div>
    </van-form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useEmployeeStore } from '../../stores/employee'
import { showToast } from 'vant'

const router = useRouter()
const route = useRoute()
const employeeStore = useEmployeeStore()
const employeeData = ref({
  name: '',
  email: '',
  department: '',
  active: true,
  learningProgress: 0
})

onMounted(async () => {
  await employeeStore.fetchEmployeeDetail(route.params.id)
  if (employeeStore.currentEmployee) {
    employeeData.value = { ...employeeStore.currentEmployee }
  }
})

const handleBack = () => {
  router.back()
}

const handleSubmit = async () => {
  try {
    await employeeStore.updateExistingEmployee(
      route.params.id, 
      employeeData.value
    )
    showToast('保存成功')
    router.push(`/employees/${route.params.id}`)
  } catch (error) {
    showToast('保存失败')
  }
}
</script>

<style scoped>
.employee-edit {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 20px;
}

.edit-form {
  padding: 10px;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.form-actions .van-button {
  flex: 1;
}
</style>
```

- [ ] **Step 5: 提交更改**
```bash
git add frontend/src/views/Employee/List.vue frontend/src/views/Employee/Detail.vue frontend/src/views/Employee/Add.vue frontend/src/views/Employee/Edit.vue
git commit -m "feat: 添加员工管理页面"
```

---

### 任务6: 课程管理页面
**Files:**
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/views/Course/List.vue`
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/views/Course/Detail.vue`
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/views/Course/Add.vue`
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/views/Course/Edit.vue`

- [ ] **Step 1: 创建课程列表页面**
```vue
<!-- src/views/Course/List.vue -->
<template>
  <div class="course-list">
    <van-nav-bar 
      title="课程管理" 
      left-text="返回"
      left-arrow 
      @click-left="handleBack"
    />

    <!-- 搜索栏 -->
    <van-search 
      v-model="searchKeyword" 
      placeholder="搜索课程名称"
      @search="handleSearch"
      @clear="handleClear"
      class="search-bar"
    />

    <!-- 分类筛选 -->
    <van-tabs v-model:active="activeTab" class="category-tabs">
      <van-tab title="全部" name="all">
        <!-- 全部课程 -->
        <div class="course-grid">
          <van-cell-group inset>
            <van-cell 
              v-for="course in courseStore.courses" 
              :key="course.id"
              :title="course.name"
              :label="course.category"
              is-link
              @click="navigateToDetail(course.id)"
            >
              <template #right-icon>
                <van-tag :type="getDifficultyType(course.difficulty)">
                  {{ course.difficulty }}
                </van-tag>
              </template>
              <template #extra>
                <div class="course-progress">
                  <van-progress 
                    :percentage="course.completionRate || 0" 
                    :stroke-width="4"
                  />
                </div>
              </template>
            </van-cell>
          </van-cell-group>
        </div>
      </van-tab>
      
      <van-tab title="编程" name="programming">
        <!-- 编程分类课程 -->
        <div class="course-grid">
          <van-cell-group inset>
            <van-cell 
              v-for="course in getCoursesByCategory('编程')" 
              :key="course.id"
              :title="course.name"
              :label="course.category"
              is-link
              @click="navigateToDetail(course.id)"
            >
              <template #right-icon>
                <van-tag :type="getDifficultyType(course.difficulty)">
                  {{ course.difficulty }}
                </van-tag>
              </template>
              <template #extra>
                <div class="course-progress">
                  <van-progress 
                    :percentage="course.completionRate || 0" 
                    :stroke-width="4"
                  />
                </div>
              </template>
            </van-cell>
          </van-cell-group>
        </div>
      </van-tab>

      <van-tab title="数据库" name="database">
        <!-- 数据库分类课程 -->
        <div class="course-grid">
          <van-cell-group inset>
            <van-cell 
              v-for="course in getCoursesByCategory('数据库')" 
              :key="course.id"
              :title="course.name"
              :label="course.category"
              is-link
              @click="navigateToDetail(course.id)"
            >
              <template #right-icon>
                <van-tag :type="getDifficultyType(course.difficulty)">
                  {{ course.difficulty }}
                </van-tag>
              </template>
              <template #extra>
                <div class="course-progress">
                  <van-progress 
                    :percentage="course.completionRate || 0" 
                    :stroke-width="4"
                  />
                </div>
              </template>
            </van-cell>
          </van-cell-group>
        </div>
      </van-tab>

      <van-tab title="前端" name="frontend">
        <!-- 前端分类课程 -->
        <div class="course-grid">
          <van-cell-group inset>
            <van-cell 
              v-for="course in getCoursesByCategory('前端')" 
              :key="course.id"
              :title="course.name"
              :label="course.category"
              is-link
              @click="navigateToDetail(course.id)"
            >
              <template #right-icon>
                <van-tag :type="getDifficultyType(course.difficulty)">
                  {{ course.difficulty }}
                </van-tag>
              </template>
              <template #extra>
                <div class="course-progress">
                  <van-progress 
                    :percentage="course.completionRate || 0" 
                    :stroke-width="4"
                  />
                </div>
              </template>
            </van-cell>
          </van-cell-group>
        </div>
      </van-tab>
    </van-tabs>

    <!-- 加载状态 -->
    <van-loading v-if="courseStore.loading" type="spinner" size="32px">
      加载中...
    </van-loading>

    <!-- 错误提示 -->
    <van-empty 
      v-else-if="courseStore.error" 
      description="加载失败"
    >
      <van-button type="primary" size="small" @click="courseStore.fetchCourses">
        重新加载
      </van-button>
    </van-empty>

    <!-- 空状态 -->
    <van-empty 
      v-else-if="courseStore.courses.length === 0" 
      description="暂无课程数据"
    >
      <van-button type="primary" size="small" @click="navigateToAdd">
        添加课程
      </van-button>
    </van-empty>

    <!-- 底部导航 -->
    <van-tabbar v-model="activeTab" fixed>
      <van-tabbar-item to="/employees" icon="people-o">
        员工管理
      </van-tabbar-item>
      <van-tabbar-item to="/courses" icon="books-o">
        课程管理
      </van-tabbar-item>
      <van-tabbar-item to="/stats/employees" icon="stats-o">
        数据统计
      </van-tabbar-item>
      <van-tabbar-item to="/rank/employees" icon="rank-o">
        排行榜
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCourseStore } from '../../stores/course'
import { showToast } from 'vant'

const router = useRouter()
const courseStore = useCourseStore()
const searchKeyword = ref('')
const activeTab = ref(0)

onMounted(() => {
  courseStore.fetchCourses()
})

const handleBack = () => {
  router.back()
}

const handleSearch = (value) => {
  if (value.trim()) {
    courseStore.searchCourse(value.trim())
  }
}

const handleClear = () => {
  courseStore.fetchCourses()
}

const navigateToDetail = (id) => {
  router.push(`/courses/${id}`)
}

const navigateToAdd = () => {
  router.push('/courses/add')
}

const getDifficultyType = (difficulty) => {
  const difficultyMap = {
    '初级': 'success',
    '中级': 'warning',
    '高级': 'danger'
  }
  return difficultyMap[difficulty] || 'default'
}

const getCoursesByCategory = (category) => {
  return courseStore.courses.filter(course => course.category === category)
}
</script>

<style scoped>
.course-list {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.search-bar {
  margin: 10px;
}

.category-tabs {
  margin-bottom: 60px;
}

.course-grid {
  padding: 10px;
}

.course-progress {
  margin-top: 8px;
}
</style>
```

- [ ] **Step 2: 创建课程详情页面**
```vue
<!-- src/views/Course/Detail.vue -->
<template>
  <div class="course-detail">
    <van-nav-bar 
      title="课程详情" 
      left-text="返回"
      left-arrow 
      @click-left="handleBack"
    />

    <!-- 加载状态 -->
    <van-loading v-if="courseStore.loading" type="spinner" size="32px">
      加载中...
    </van-loading>

    <!-- 课程信息 -->
    <div v-else-if="courseStore.currentCourse" class="course-info">
      <van-cell-group inset>
        <van-cell title="课程名称" :value="courseStore.currentCourse.name" />
        <van-cell title="课程描述" :value="courseStore.currentCourse.description" />
        <van-cell title="分类" :value="courseStore.currentCourse.category" />
        <van-cell 
          title="难度" 
          :value="courseStore.currentCourse.difficulty"
        >
          <template #icon>
            <van-tag :type="getDifficultyType(courseStore.currentCourse.difficulty)">
              {{ courseStore.currentCourse.difficulty }}
            </van-tag>
          </template>
        </van-cell>
        <van-cell title="总课时" :value="`${courseStore.currentCourse.totalHours}小时`" />
        <van-cell title="完成率">
          <template #right-icon>
            <van-progress 
              :percentage="courseStore.currentCourse.completionRate || 0" 
              :stroke-width="6"
              style="width: 150px;"
            />
          </template>
        </van-cell>
      </van-cell-group>

      <!-- 操作按钮 -->
      <div class="course-actions">
        <van-button 
          type="primary" 
          block 
          @click="navigateToEdit"
        >
          编辑课程
        </van-button>
        <van-button 
          type="danger" 
          block 
          @click="handleDelete"
        >
          删除课程
        </van-button>
      </div>
    </div>

    <!-- 错误状态 -->
    <van-empty v-else description="获取课程详情失败" />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useCourseStore } from '../../stores/course'
import { showToast, showDialog } from 'vant'

const router = useRouter()
const route = useRoute()
const courseStore = useCourseStore()

onMounted(() => {
  courseStore.fetchCourseDetail(route.params.id)
})

const handleBack = () => {
  router.back()
}

const navigateToEdit = () => {
  router.push(`/courses/edit/${route.params.id}`)
}

const handleDelete = async () => {
  try {
    await showDialog({
      title: '确认删除',
      message: '确定要删除此课程吗？',
      confirmButtonText: '删除',
      confirmButtonType: 'danger'
    })
    
    await courseStore.deleteExistingCourse(route.params.id)
    showToast('删除成功')
    router.push('/courses')
  } catch (error) {
    // 用户取消删除
  }
}

const getDifficultyType = (difficulty) => {
  const difficultyMap = {
    '初级': 'success',
    '中级': 'warning',
    '高级': 'danger'
  }
  return difficultyMap[difficulty] || 'default'
}
</script>

<style scoped>
.course-detail {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 20px;
}

.course-info {
  padding: 10px;
}

.course-actions {
  padding: 10px;
  margin-top: 20px;
}

.course-actions .van-button {
  margin-bottom: 10px;
}
</style>
```

- [ ] **Step 3: 创建添加课程页面**
```vue
<!-- src/views/Course/Add.vue -->
<template>
  <div class="course-add">
    <van-nav-bar 
      title="添加课程" 
      left-text="返回"
      left-arrow 
      @click-left="handleBack"
    />

    <van-form @submit="handleSubmit" class="add-form">
      <van-field
        v-model="courseData.name"
        label="课程名称"
        placeholder="请输入课程名称"
        required
      />

      <van-field
        v-model="courseData.description"
        label="课程描述"
        placeholder="请输入课程描述"
        type="textarea"
        rows="3"
      />

      <van-field
        v-model="courseData.category"
        label="课程分类"
        placeholder="请输入课程分类"
      />

      <van-field
        v-model="courseData.difficulty"
        label="课程难度"
        placeholder="请选择难度"
      >
        <template #input>
          <van-picker
            v-model="courseData.difficulty"
            :columns="['初级', '中级', '高级']"
            @confirm="handleDifficultyChange"
          />
        </template>
      </van-field>

      <van-field
        v-model="courseData.totalHours"
        label="总课时"
        placeholder="请输入总课时"
        type="number"
      >
        <template #input-label>
          <span>小时</span>
        </template>
      </van-field>

      <van-field
        v-model="courseData.completionRate"
        label="完成率"
        placeholder="请输入完成率"
        type="number"
      >
        <template #input-label>
          <span>%</span>
        </template>
      </van-field>

      <div class="form-actions">
        <van-button type="default" block @click="handleBack">
          取消
        </van-button>
        <van-button type="primary" native-type="submit" block>
          添加
        </van-button>
      </div>
    </van-form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCourseStore } from '../../stores/course'
import { showToast } from 'vant'

const router = useRouter()
const courseStore = useCourseStore()
const courseData = ref({
  name: '',
  description: '',
  category: '',
  difficulty: '初级',
  totalHours: 0,
  completionRate: 0
})

const handleBack = () => {
  router.back()
}

const handleDifficultyChange = (value) => {
  courseData.value.difficulty = value
}

const handleSubmit = async () => {
  try {
    await courseStore.addNewCourse(courseData.value)
    showToast('添加成功')
    router.push('/courses')
  } catch (error) {
    showToast('添加失败')
  }
}
</script>

<style scoped>
.course-add {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 20px;
}

.add-form {
  padding: 10px;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.form-actions .van-button {
  flex: 1;
}
</style>
```

- [ ] **Step 4: 创建编辑课程页面**
```vue
<!-- src/views/Course/Edit.vue -->
<template>
  <div class="course-edit">
    <van-nav-bar 
      title="编辑课程" 
      left-text="返回"
      left-arrow 
      @click-left="handleBack"
    />

    <!-- 加载状态 -->
    <van-loading v-if="courseStore.loading" type="spinner" size="32px">
      加载中...
    </van-loading>

    <van-form 
      v-else 
      @submit="handleSubmit" 
      class="edit-form"
    >
      <van-field
        v-model="courseData.name"
        label="课程名称"
        placeholder="请输入课程名称"
        required
      />

      <van-field
        v-model="courseData.description"
        label="课程描述"
        placeholder="请输入课程描述"
        type="textarea"
        rows="3"
      />

      <van-field
        v-model="courseData.category"
        label="课程分类"
        placeholder="请输入课程分类"
      />

      <van-field
        v-model="courseData.difficulty"
        label="课程难度"
        placeholder="请选择难度"
      >
        <template #input>
          <van-picker
            v-model="courseData.difficulty"
            :columns="['初级', '中级', '高级']"
            @confirm="handleDifficultyChange"
          />
        </template>
      </van-field>

      <van-field
        v-model="courseData.totalHours"
        label="总课时"
        placeholder="请输入总课时"
        type="number"
      >
        <template #input-label>
          <span>小时</span>
        </template>
      </van-field>

      <van-field
        v-model="courseData.completionRate"
        label="完成率"
        placeholder="请输入完成率"
        type="number"
      >
        <template #input-label>
          <span>%</span>
        </template>
      </van-field>

      <div class="form-actions">
        <van-button type="default" block @click="handleBack">
          取消
        </van-button>
        <van-button type="primary" native-type="submit" block>
          保存
        </van-button>
      </div>
    </van-form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useCourseStore } from '../../stores/course'
import { showToast } from 'vant'

const router = useRouter()
const route = useRoute()
const courseStore = useCourseStore()
const courseData = ref({
  name: '',
  description: '',
  category: '',
  difficulty: '初级',
  totalHours: 0,
  completionRate: 0
})

onMounted(async () => {
  await courseStore.fetchCourseDetail(route.params.id)
  if (courseStore.currentCourse) {
    courseData.value = { ...courseStore.currentCourse }
  }
})

const handleBack = () => {
  router.back()
}

const handleDifficultyChange = (value) => {
  courseData.value.difficulty = value
}

const handleSubmit = async () => {
  try {
    await courseStore.updateExistingCourse(
      route.params.id, 
      courseData.value
    )
    showToast('保存成功')
    router.push(`/courses/${route.params.id}`)
  } catch (error) {
    showToast('保存失败')
  }
}
</script>

<style scoped>
.course-edit {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 20px;
}

.edit-form {
  padding: 10px;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.form-actions .van-button {
  flex: 1;
}
</style>
```

- [ ] **Step 5: 提交更改**
```bash
git add frontend/src/views/Course/List.vue frontend/src/views/Course/Detail.vue frontend/src/views/Course/Add.vue frontend/src/views/Course/Edit.vue
git commit -m "feat: 添加课程管理页面"
```

---

### 任务7: 数据统计和排行榜页面
**Files:**
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/views/Stats/EmployeeStats.vue`
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/views/Stats/CourseStats.vue`
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/views/Rank/EmployeeRank.vue`

- [ ] **Step 1: 创建员工统计页面**
```vue
<!-- src/views/Stats/EmployeeStats.vue -->
<template>
  <div class="employee-stats">
    <van-nav-bar 
      title="员工统计" 
      left-text="返回"
      left-arrow 
      @click-left="handleBack"
    />

    <!-- 统计卡片 -->
    <div class="stats-cards">
      <van-card 
        title="总员工数" 
        :desc="employeeStore.stats?.totalEmployees || 0"
        class="stat-card"
      >
        <template #icon>
          <van-icon name="people-o" size="24px" />
        </template>
      </van-card>

      <van-card 
        title="在职员工" 
        :desc="employeeStore.stats?.activeEmployees || 0"
        class="stat-card"
      >
        <template #icon>
          <van-icon name="checked" size="24px" />
        </template>
      </van-card>

      <van-card 
        title="离职员工" 
        :desc="(employeeStore.stats?.totalEmployees - employeeStore.stats?.activeEmployees) || 0"
        class="stat-card"
      >
        <template #icon>
          <van-icon name="cross" size="24px" />
        </template>
      </van-card>

      <van-card 
        title="在职率" 
        :desc="`${Math.round(employeeStore.stats?.activeRate * 100) || 0}%`"
        class="stat-card"
      >
        <template #icon>
          <van-icon name="stats-o" size="24px" />
        </template>
      </van-card>
    </div>

    <!-- 部门统计 -->
    <div class="department-stats">
      <van-cell-group inset>
        <van-cell title="部门分布" />
        <van-cell 
          v-for="(count, department) in employeeStore.departmentStats" 
          :key="department"
          :title="department"
          :label="`${count}人`"
        />
      </van-cell-group>
    </div>

    <!-- 底部导航 -->
    <van-tabbar v-model="activeTab" fixed>
      <van-tabbar-item to="/employees" icon="people-o">
        员工管理
      </van-tabbar-item>
      <van-tabbar-item to="/courses" icon="books-o">
        课程管理
      </van-tabbar-item>
      <van-tabbar-item to="/stats/employees" icon="stats-o">
        数据统计
      </van-tabbar-item>
      <van-tabbar-item to="/rank/employees" icon="rank-o">
        排行榜
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useEmployeeStore } from '../../stores/employee'

const router = useRouter()
const employeeStore = useEmployeeStore()
const activeTab = ref(2)

onMounted(() => {
  employeeStore.fetchEmployeeStats()
  employeeStore.fetchDepartmentStats()
})

const handleBack = () => {
  router.back()
}
</script>

<style scoped>
.employee-stats {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 60px;
}

.stats-cards {
  padding: 10px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.stat-card {
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.department-stats {
  padding: 10px;
  margin-top: 10px;
}
</style>
```

- [ ] **Step 2: 创建课程统计页面**
```vue
<!-- src/views/Stats/CourseStats.vue -->
<template>
  <div class="course-stats">
    <van-nav-bar 
      title="课程统计" 
      left-text="返回"
      left-arrow 
      @click-left="handleBack"
    />

    <!-- 统计卡片 -->
    <div class="stats-cards">
      <van-card 
        title="总课程数" 
        :desc="courseStore.stats?.totalCourses || 0"
        class="stat-card"
      >
        <template #icon>
          <van-icon name="books-o" size="24px" />
        </template>
      </van-card>

      <van-card 
        title="平均完成率" 
        :desc="`${Math.round(courseStore.stats?.averageCompletionRate || 0)}%`"
        class="stat-card"
      >
        <template #icon>
          <van-icon name="stats-o" size="24px" />
        </template>
      </van-card>

      <van-card 
        title="编程课程" 
        :desc="getCategoryCount('编程')"
        class="stat-card"
      >
        <template #icon>
          <van-icon name="code-o" size="24px" />
        </template>
      </van-card>

      <van-card 
        title="数据库课程" 
        :desc="getCategoryCount('数据库')"
        class="stat-card"
      >
        <template #icon>
          <van-icon name="apps-o" size="24px" />
        </template>
      </van-card>

      <van-card 
        title="前端课程" 
        :desc="getCategoryCount('前端')"
        class="stat-card"
      >
        <template #icon>
          <van-icon name="wap-nav-o" size="24px" />
        </template>
      </van-card>
    </div>

    <!-- 难度分布 -->
    <div class="difficulty-stats">
      <van-cell-group inset>
        <van-cell title="难度分布" />
        <van-cell 
          v-for="(count, difficulty) in difficultyCounts" 
          :key="difficulty"
          :title="difficulty"
          :label="`${count}门`"
        />
      </van-cell-group>
    </div>

    <!-- 底部导航 -->
    <van-tabbar v-model="activeTab" fixed>
      <van-tabbar-item to="/employees" icon="people-o">
        员工管理
      </van-tabbar-item>
      <van-tabbar-item to="/courses" icon="books-o">
        课程管理
      </van-tabbar-item>
      <van-tabbar-item to="/stats/employees" icon="stats-o">
        数据统计
      </van-tabbar-item>
      <van-tabbar-item to="/rank/employees" icon="rank-o">
        排行榜
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCourseStore } from '../../stores/course'

const router = useRouter()
const courseStore = useCourseStore()
const activeTab = ref(2)

onMounted(() => {
  courseStore.fetchCourseStats()
  courseStore.fetchCourses()
})

const handleBack = () => {
  router.back()
}

const getCategoryCount = (category) => {
  return courseStore.courses.filter(course => course.category === category).length
}

const difficultyCounts = computed(() => {
  const counts = { '初级': 0, '中级': 0, '高级': 0 }
  courseStore.courses.forEach(course => {
    if (counts[course.difficulty]) {
      counts[course.difficulty]++
    }
  })
  return counts
})
</script>

<style scoped>
.course-stats {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 60px;
}

.stats-cards {
  padding: 10px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.stat-card {
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.difficulty-stats {
  padding: 10px;
  margin-top: 10px;
}
</style>
```

- [ ] **Step 2: 创建员工学习进度排行榜页面**
```vue
<!-- src/views/Rank/EmployeeRank.vue -->
<template>
  <div class="employee-rank">
    <van-nav-bar 
      title="学习进度排行榜" 
      left-text="返回"
      left-arrow 
      @click-left="handleBack"
    />

    <!-- 排行榜列表 -->
    <div class="rank-list">
      <van-cell-group inset>
        <van-cell 
          v-for="(employee, index) in employeeStore.rankings" 
          :key="employee.id"
          :title="employee.name"
          :label="employee.department"
        >
          <template #icon>
            <div class="rank-number" :class="getRankClass(index)">
              {{ index + 1 }}
            </div>
          </template>
          <template #right-icon>
            <div class="rank-progress">
              <van-progress 
                :percentage="employee.learningProgress || 0" 
                :stroke-width="8"
              />
            </div>
          </template>
          <template #extra>
            <div class="rank-info">
              <van-tag type="primary">
                {{ employee.learningProgress }}%
              </van-tag>
            </div>
          </template>
        </van-cell>
      </van-cell-group>
    </div>

    <!-- 底部导航 -->
    <van-tabbar v-model="activeTab" fixed>
      <van-tabbar-item to="/employees" icon="people-o">
        员工管理
      </van-tabbar-item>
      <van-tabbar-item to="/courses" icon="books-o">
        课程管理
      </van-tabbar-item>
      <van-tabbar-item to="/stats/employees" icon="stats-o">
        数据统计
      </van-tabbar-item>
      <van-tabbar-item to="/rank/employees" icon="rank-o">
        排行榜
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useEmployeeStore } from '../../stores/employee'

const router = useRouter()
const employeeStore = useEmployeeStore()
const activeTab = ref(3)

onMounted(() => {
  employeeStore.fetchEmployeeRankings()
})

const handleBack = () => {
  router.back()
}

const getRankClass = (index) => {
  if (index === 0) return 'gold'
  if (index === 1) return 'silver'
  if (index === 2) return 'bronze'
  return 'normal'
}
</script>

<style scoped>
.employee-rank {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 60px;
}

.rank-list {
  padding: 10px;
}

.rank-number {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
  margin-right: 10px;
}

.rank-number.gold {
  background-color: #ffd700;
  color: #000;
}

.rank-number.silver {
  background-color: #c0c0c0;
  color: #000;
}

.rank-number.bronze {
  background-color: #cd7f32;
  color: #fff;
}

.rank-number.normal {
  background-color: #f0f0f0;
  color: #666;
}

.rank-progress {
  width: 100px;
}
</style>
```

- [ ] **Step 3: 提交更改**
```bash
git add frontend/src/views/Stats/EmployeeStats.vue frontend/src/views/Stats/CourseStats.vue frontend/src/views/Rank/EmployeeRank.vue
git commit -m "feat: 添加数据统计和排行榜页面"
```

---

### 任务8: 暗黑模式配置
**Files:**
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/assets/css/variables.css`
- 创建: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/assets/css/global.css`
- 修改: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/src/main.js`

- [ ] **Step 1: 创建暗黑模式变量定义**
```css
/* src/assets/css/variables.css */
/* 暗黑模式变量定义 */
:root {
  /* 浅色模式 */
  --van-background-color: #f5f5f5;
  --van-text-color: #323233;
  --van-text-color-2: #646566;
  --van-text-color-3: #969799;
  --van-border-color: #ebedf0;
  --van-danger-color: #ee0a24;
  --van-warning-color: #ff976a;
  --van-success-color: #07c160;
  --van-primary-color: #1989fa;
  
  /* 卡片背景 */
  --card-bg: #fff;
  --card-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  
  /* 导航栏 */
  --nav-bar-bg: #1989fa;
  --nav-bar-text: #fff;
}

/* 暗黑模式 */
[data-theme="dark"] {
  /* 深色模式 */
  --van-background-color: #1a1a1a;
  --van-text-color: #e0e0e0;
  --van-text-color-2: #a0a0a0;
  --van-text-color-3: #606060;
  --van-border-color: #333;
  --van-danger-color: #ff3d68;
  --van-warning-color: #ff6b6b;
  --van-success-color: #52c41a;
  --van-primary-color: #1890ff;
  
  /* 卡片背景 */
  --card-bg: #2a2a2a;
  --card-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  
  /* 导航栏 */
  --nav-bar-bg: #001529;
  --nav-bar-text: #e0e0e0;
}
```

- [ ] **Step 2: 创建全局样式**
```css
/* src/assets/css/global.css */
@import './variables.css';

/* 全局样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background-color: var(--van-background-color);
  color: var(--van-text-color);
  line-height: 1.6;
  transition: background-color 0.3s ease, color 0.3s ease;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .stats-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .stats-cards {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 3: 在main.js中引入样式**
```javascript
// src/main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import 'vant/lib/index.css'
import './assets/css/global.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
```

- [ ] **Step 4: 添加主题切换功能**
```javascript
// src/utils/theme.js
// 主题切换工具
export const getCurrentTheme = () => {
  return localStorage.getItem('theme') || 'light'
}

export const setTheme = (theme) => {
  localStorage.setItem('theme', theme)
  document.documentElement.setAttribute('data-theme', theme)
}

export const toggleTheme = () => {
  const currentTheme = getCurrentTheme()
  const newTheme = currentTheme === 'light' ? 'dark' : 'light'
  setTheme(newTheme)
  return newTheme
}

export const initTheme = () => {
  const theme = getCurrentTheme()
  setTheme(theme)
}
```

- [ ] **Step 5: 创建主题切换组件**
```vue
<!-- src/components/ThemeSwitch.vue -->
<template>
  <van-button 
    type="primary" 
    size="small"
    @click="toggleTheme"
  >
    {{ currentTheme === 'light' ? '暗黑模式' : '浅色模式' }}
  </van-button>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getCurrentTheme, toggleTheme } from '../utils/theme'

const currentTheme = ref('light')

onMounted(() => {
  currentTheme.value = getCurrentTheme()
})

const handleToggle = () => {
  const newTheme = toggleTheme()
  currentTheme.value = newTheme
}
</script>
```

- [ ] **Step 6: 在App.vue中初始化主题**
```javascript
// src/App.vue
import { onMounted } from 'vue'
import { initTheme } from './utils/theme'

onMounted(() => {
  initTheme()
})
```

- [ ] **Step 7: 提交更改**
```bash
git add frontend/src/assets/css/variables.css frontend/src/assets/css/global.css frontend/src/utils/theme.js frontend/src/components/ThemeSwitch.vue frontend/src/main.js frontend/src/App.vue
git commit -m "feat: 添加暗黑模式支持"
```

---

### 任务9: 启动项目
**Files:**
- 修改: `d:/Ming/MIngWork/ideaProject/spring-boot-learning-progress/frontend/package.json`

- [ ] **Step 1: 配置代理**
```json
// package.json
{
  "scripts": {
    "dev": "vite --mode dev",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "axios": "^1.6.7",
    "pinia": "^2.1.7",
    "vant": "^4.8.12",
    "vue": "^3.4.15",
    "vue-router": "^4.2.5"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0.3",
    "vite": "^5.0.12"
  }
}
```

- [ ] **Step 2: 创建环境配置文件**
```javascript
// frontend/.env.dev
VITE_API_BASE_URL = 'http://localhost:8080/learning-progress/api'
```

- [ ] **Step 3: 修改API配置**
```javascript
// src/api/index.js
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000
})

export default api
```

- [ ] **Step 4: 启动开发服务器**
```bash
cd frontend && npm run dev
```

- [ ] **Step 5: 检查项目是否正常运行**
- 访问 http://localhost:3000
- 检查各个页面是否可以正常加载和交互

- [ ] **Step 6: 提交最终更改**
```bash
git add frontend/package.json frontend/.env.dev frontend/src/api/index.js
git commit -m "feat: 配置环境变量和启动脚本"
```

---

## 测试计划

### 功能测试
- 员工管理模块测试：添加、编辑、删除、搜索员工
- 课程管理模块测试：添加、编辑、删除、搜索课程
- 数据统计模块测试：验证统计数据是否正确显示
- 学习进度追踪测试：检查排行榜功能

### 界面测试
- 页面布局是否合理
- 颜色搭配是否符合设计规范
- 响应式设计是否正常
- 暗黑模式切换是否正常

### 性能测试
- 页面加载速度
- API请求响应时间
- 资源加载优化

---

## 部署建议

### 开发环境部署
- 使用 `npm run dev` 启动开发服务器
- 后端服务启动在 http://localhost:8080/learning-progress

### 生产环境部署
- 使用 `npm run build` 构建生产版本
- 将构建产物部署到静态资源服务器
- 配置Nginx反向代理到后端API

---

## 项目总结

本项目是一个完整的H5学习进度管理系统，实现了与Spring Boot后端系统的对接，提供了员工管理、课程管理、数据统计和学习进度追踪等核心功能。项目使用现代化的Vue 3 + Vite技术栈，支持暗黑模式，具备良好的用户体验和响应式设计。

项目采用模块化开发，各个功能模块独立封装，通过API与后端系统通信。代码结构清晰，易于维护和扩展。
