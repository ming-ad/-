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