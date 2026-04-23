<template>
  <div class="employee-courses">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="我的课程"
        left-text="返回"
        left-arrow
        @click-left="handleBack"
        background="transparent"
        fixed
        placeholder
      />
    </div>

    <!-- 搜索栏 -->
    <div class="search-section">
      <van-search
        v-model="searchKeyword"
        placeholder="搜索课程名称"
        @search="handleSearch"
        @clear="handleClear"
        class="search-bar"
      />
    </div>

    <!-- 分类筛选 -->
    <div class="tabs-section">
      <van-tabs v-model:active="activeTab" class="category-tabs">
        <van-tab title="全部" name="all">
          <!-- 全部课程 -->
          <van-list
            v-model:loading="loading"
            :finished="finished"
            finished-text="没有更多了"
            class="course-list"
          >
            <div class="card-item" v-for="course in filteredCourses" :key="course.id">
              <van-cell
                :title="course.name"
                :label="course.teacher"
                is-link
                @click="navigateToDetail(course.id)"
                class="card-content"
              >
                <template #icon>
                  <van-image
                    width="60px"
                    height="60px"
                    :src="course.cover || '/images/avatar1.jpg'"
                    fit="cover"
                    class="course-cover"
                  />
                </template>
                <template #right-icon>
                  <van-tag :type="getCourseStatusType(course.status)">
                    {{ course.status }}
                  </van-tag>
                </template>
                <template #extra>
                  <div class="course-progress" v-if="course.learningProgress > 0 && course.learningProgress < 100">
                    <van-progress
                      :percentage="course.learningProgress || 0"
                      :stroke-width="4"
                    />
                  </div>
                </template>
              </van-cell>
            </div>
          </van-list>
        </van-tab>

        <van-tab title="必修课" name="required">
          <!-- 必修课 -->
          <van-list
            v-model:loading="loading"
            :finished="finished"
            finished-text="没有更多了"
            class="course-list"
          >
            <div class="card-item" v-for="course in getCoursesByType('required')" :key="course.id">
              <van-cell
                :title="course.name"
                :label="course.teacher"
                is-link
                @click="navigateToDetail(course.id)"
                class="card-content"
              >
                <template #icon>
                  <van-image
                    width="60px"
                    height="60px"
                    :src="course.cover || '/images/avatar1.jpg'"
                    fit="cover"
                    class="course-cover"
                  />
                </template>
                <template #right-icon>
                  <van-tag :type="getCourseStatusType(course.status)">
                    {{ course.status }}
                  </van-tag>
                </template>
                <template #extra>
                  <div class="course-progress" v-if="course.learningProgress > 0 && course.learningProgress < 100">
                    <van-progress
                      :percentage="course.learningProgress || 0"
                      :stroke-width="4"
                    />
                  </div>
                </template>
              </van-cell>
            </div>
          </van-list>
        </van-tab>

        <van-tab title="选修课" name="elective">
          <!-- 选修课 -->
          <van-list
            v-model:loading="loading"
            :finished="finished"
            finished-text="没有更多了"
            class="course-list"
          >
            <div class="card-item" v-for="course in getCoursesByType('elective')" :key="course.id">
              <van-cell
                :title="course.name"
                :label="course.teacher"
                is-link
                @click="navigateToDetail(course.id)"
                class="card-content"
              >
                <template #icon>
                  <van-image
                    width="60px"
                    height="60px"
                    :src="course.cover || '/images/avatar1.jpg'"
                    fit="cover"
                    class="course-cover"
                  />
                </template>
                <template #right-icon>
                  <van-tag :type="getCourseStatusType(course.status)">
                    {{ course.status }}
                  </van-tag>
                </template>
                <template #extra>
                  <div class="course-progress" v-if="course.learningProgress > 0 && course.learningProgress < 100">
                    <van-progress
                      :percentage="course.learningProgress || 0"
                      :stroke-width="4"
                    />
                  </div>
                </template>
              </van-cell>
            </div>
          </van-list>
        </van-tab>

        <van-tab title="已完成" name="completed">
          <!-- 已完成 -->
          <van-list
            v-model:loading="loading"
            :finished="finished"
            finished-text="没有更多了"
            class="course-list"
          >
            <div class="card-item" v-for="course in getCoursesByType('completed')" :key="course.id">
              <van-cell
                :title="course.name"
                :label="course.teacher"
                is-link
                @click="navigateToDetail(course.id)"
                class="card-content"
              >
                <template #icon>
                  <van-image
                    width="60px"
                    height="60px"
                    :src="course.cover || '/images/avatar1.jpg'"
                    fit="cover"
                    class="course-cover"
                  />
                </template>
                <template #right-icon>
                  <van-tag :type="getCourseStatusType(course.status)">
                    {{ course.status }}
                  </van-tag>
                </template>
                <template #extra>
                  <div class="course-progress" v-if="course.learningProgress > 0 && course.learningProgress < 100">
                    <van-progress
                      :percentage="course.learningProgress || 0"
                      :stroke-width="4"
                    />
                  </div>
                </template>
              </van-cell>
            </div>
          </van-list>
        </van-tab>
      </van-tabs>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useEmployeeStore } from '../../stores/employee'
import { showToast } from 'vant'

const router = useRouter()
const employeeStore = useEmployeeStore()
const searchKeyword = ref('')
const activeTab = ref('all')
const loading = ref(false)
const finished = ref(false)

// 模拟课程数据
const courses = ref([
  { id: 1, name: 'Vue.js从入门到精通', teacher: '张三', status: '进行中', type: 'required', learningProgress: 60, cover: '/images/avatar1.jpg' },
  { id: 2, name: 'React开发实战', teacher: '李四', status: '未开始', type: 'elective', learningProgress: 0, cover: '/images/avatar1.jpg' },
  { id: 3, name: 'JavaScript高级编程', teacher: '王五', status: '已完成', type: 'required', learningProgress: 100, cover: '/images/avatar1.jpg' },
  { id: 4, name: 'Node.js全栈开发', teacher: '赵六', status: '进行中', type: 'elective', learningProgress: 30, cover: '/images/avatar1.jpg' },
  { id: 5, name: 'TypeScript实战', teacher: '钱七', status: '未开始', type: 'required', learningProgress: 0, cover: '/images/avatar1.jpg' }
])

// 过滤课程
const filteredCourses = computed(() => {
  let result = courses.value

  // 根据搜索关键词过滤
  if (searchKeyword.value) {
    result = result.filter(course => course.name.includes(searchKeyword.value))
  }

  // 根据标签过滤
  if (activeTab.value !== 'all') {
    result = result.filter(course => course.type === activeTab.value || (activeTab.value === 'completed' && course.status === '已完成'))
  }

  return result
})

// 根据课程状态获取标签类型
const getCourseStatusType = (status) => {
  const statusMap = {
    '进行中': 'primary',
    '未开始': 'default',
    '已完成': 'success'
  }
  return statusMap[status] || 'default'
}

// 根据课程类型获取课程列表
const getCoursesByType = (type) => {
  if (type === 'completed') {
    return courses.value.filter(course => course.status === '已完成')
  }
  return courses.value.filter(course => course.type === type)
}

const handleBack = () => {
  router.back()
}

const handleSearch = (value) => {
  if (value.trim()) {
    showToast(`搜索课程: ${value}`)
  }
}

const handleClear = () => {
  searchKeyword.value = ''
}

const navigateToDetail = (id) => {
  router.push(`/employee/courses/${id}`)
}

onMounted(() => {
  // 模拟加载数据
  loading.value = true
  setTimeout(() => {
    loading.value = false
    finished.value = true
  }, 1000)
})
</script>

<style scoped>
.employee-courses {
  min-height: 100vh;
  background-color: #f8f9fa;
  padding-top: 44px; /* 为导航栏预留空间 */
}

/* 高亮通栏顶导航 */
.top-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* 搜索栏区域 */
.search-section {
  padding: 16px;
  background-color: #f8f9fa;
}

.search-bar {
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

/* 标签页区域 */
.tabs-section {
  margin-bottom: 20px;
}

.category-tabs {
  background-color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

/* 课程列表 */
.course-list {
  padding: 0 16px;
}

.card-item {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  margin-bottom: 12px;
}

.card-item:active {
  transform: scale(0.98);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.card-content {
  background-color: #fff;
  border-radius: 12px;
}

.course-cover {
  border-radius: 8px;
}

.course-progress {
  margin-top: 8px;
}
</style>
