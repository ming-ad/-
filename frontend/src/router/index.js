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