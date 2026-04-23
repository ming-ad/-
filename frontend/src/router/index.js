import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/master'
  },
  {
    path: '/master',
    name: 'MasterList',
    component: () => import('../views/Employee/List.vue'),
    meta: { title: '学员管理' }
  },
  {
    path: '/master/:id',
    name: 'MasterDetail',
    component: () => import('../views/Employee/Detail.vue'),
    meta: { title: '学员详情' }
  },
  {
    path: '/master/add',
    name: 'MasterAdd',
    component: () => import('../views/Employee/Add.vue'),
    meta: { title: '添加学员' }
  },
  {
    path: '/master/edit/:id',
    name: 'MasterEdit',
    component: () => import('../views/Employee/Edit.vue'),
    meta: { title: '编辑学员' }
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
    meta: { title: '课程看板' }
  },
  {
    path: '/rank/employees',
    name: 'EmployeeRank',
    component: () => import('../views/Rank/EmployeeRank.vue'),
    meta: { title: '学习排行榜' }
  },
  // 员工端路由
  {
    path: '/employee',
    redirect: '/employee/home'
  },
  {
    path: '/employee/home',
    name: 'EmployeeHome',
    component: () => import('../views/Employee/EmployeeHome.vue'),
    meta: { title: '学习平台' }
  },
  {
    path: '/employee/courses',
    name: 'EmployeeCourses',
    component: () => import('../views/Employee/EmployeeCourses.vue'),
    meta: { title: '我的课程' }
  },
  {
    path: '/employee/courses/:id',
    name: 'EmployeeCourseDetail',
    component: () => import('../views/Employee/EmployeeCourseDetail.vue'),
    meta: { title: '课程详情' }
  },
  {
    path: '/employee/map',
    name: 'EmployeeLearningMap',
    component: () => import('../views/Employee/EmployeeLearningMap.vue'),
    meta: { title: '学习地图' }
  },
  {
    path: '/employee/profile',
    name: 'EmployeeProfile',
    component: () => import('../views/Employee/EmployeeProfile.vue'),
    meta: { title: '我的' }
  },
  {
    path: '/employee/edit-profile',
    name: 'EmployeeEditProfile',
    component: () => import('../views/Employee/EmployeeEditProfile.vue'),
    meta: { title: '编辑资料' }
  },
  {
    path: '/employee/learning-records',
    name: 'EmployeeLearningRecords',
    component: () => import('../views/Employee/EmployeeLearningRecords.vue'),
    meta: { title: '学习记录' }
  },
  {
    path: '/employee/certificates',
    name: 'EmployeeCertificates',
    component: () => import('../views/Employee/EmployeeCertificates.vue'),
    meta: { title: '我的证书' }
  },
  {
    path: '/employee/plan',
    name: 'EmployeePlan',
    component: () => import('../views/Employee/EmployeePlan.vue'),
    meta: { title: '学习计划' }
  },
  {
    path: '/employee/exam-records',
    name: 'EmployeeExamRecords',
    component: () => import('../views/Employee/EmployeeExamRecords.vue'),
    meta: { title: '考试记录' }
  },
  {
    path: '/employee/favorites',
    name: 'EmployeeFavorites',
    component: () => import('../views/Employee/EmployeeFavorites.vue'),
    meta: { title: '我的收藏' }
  },
  {
    path: '/employee/settings',
    name: 'EmployeeSettings',
    component: () => import('../views/Employee/EmployeeSettings.vue'),
    meta: { title: '设置' }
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