<template>
  <div class="course-list">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="课程管理"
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
          <div class="course-grid">
            <van-cell-group inset>
              <div class="card-item" v-for="course in courseStore.courses" :key="course.id">
                <van-cell
                  :title="course.name"
                  :label="course.category"
                  is-link
                  @click="navigateToDetail(course.id)"
                  class="card-content"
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
              </div>
            </van-cell-group>
          </div>
        </van-tab>

        <van-tab title="编程" name="programming">
          <!-- 编程分类课程 -->
          <div class="course-grid">
            <van-cell-group inset>
              <div class="card-item" v-for="course in getCoursesByCategory('编程')" :key="course.id">
                <van-cell
                  :title="course.name"
                  :label="course.category"
                  is-link
                  @click="navigateToDetail(course.id)"
                  class="card-content"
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
              </div>
            </van-cell-group>
          </div>
        </van-tab>

        <van-tab title="数据库" name="database">
          <!-- 数据库分类课程 -->
          <div class="course-grid">
            <van-cell-group inset>
              <div class="card-item" v-for="course in getCoursesByCategory('数据库')" :key="course.id">
                <van-cell
                  :title="course.name"
                  :label="course.category"
                  is-link
                  @click="navigateToDetail(course.id)"
                  class="card-content"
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
              </div>
            </van-cell-group>
          </div>
        </van-tab>

        <van-tab title="前端" name="frontend">
          <!-- 前端分类课程 -->
          <div class="course-grid">
            <van-cell-group inset>
              <div class="card-item" v-for="course in getCoursesByCategory('前端')" :key="course.id">
                <van-cell
                  :title="course.name"
                  :label="course.category"
                  is-link
                  @click="navigateToDetail(course.id)"
                  class="card-content"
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
              </div>
            </van-cell-group>
          </div>
        </van-tab>
      </van-tabs>
    </div>

    <!-- 加载状态 -->
    <div v-if="courseStore.loading" class="loading-container">
      <van-loading type="spinner" size="32px">
        加载中...
      </van-loading>
    </div>

    <!-- 错误提示 -->
    <div v-else-if="courseStore.error" class="error-container">
      <van-empty description="加载失败">
        <van-button type="primary" size="small" @click="courseStore.fetchCourses">
          重新加载
        </van-button>
      </van-empty>
    </div>

    <!-- 空状态 -->
    <div v-else-if="courseStore.courses.length === 0" class="empty-container">
      <van-empty description="暂无课程数据">
        <van-button type="primary" size="small" @click="navigateToAdd">
          添加课程
        </van-button>
      </van-empty>
    </div>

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

/* 加载状态容器 */
.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
}

/* 错误提示容器 */
.error-container {
  padding: 20px;
}

/* 空状态容器 */
.empty-container {
  padding: 20px;
}

/* 课程列表容器 */
.course-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 0 16px;
}

/* 白色圆角卡片布局 */
.card-item {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.card-item:active {
  transform: scale(0.98);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.card-content {
  background-color: #fff;
  border-radius: 12px;
}

/* 课程进度条 */
.course-progress {
  margin-top: 8px;
}
</style>