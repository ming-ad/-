<template>
  <div class="employee-learning-records">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="学习记录"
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

    <!-- 学习记录列表 -->
    <div class="records-section">
      <div class="section-title">学习记录</div>
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        class="records-list"
      >
        <div class="card-item" v-for="record in filteredRecords" :key="record.id">
          <van-cell
            :title="record.courseName"
            :label="`学习时间：${record.learningTime}分钟`"
            is-link
            @click="navigateToCourse(record.courseId)"
            class="card-content"
          >
            <template #icon>
              <van-image
                width="60px"
                height="60px"
                :src="record.cover || '/images/avatar1.jpg'"
                fit="cover"
                class="course-cover"
              />
            </template>
            <template #right-icon>
              <div class="record-info">
                <div class="learning-progress">{{ record.learningProgress }}%</div>
                <div class="date">{{ record.date }}</div>
              </div>
            </template>
          </van-cell>
        </div>
      </van-list>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'

const router = useRouter()
const searchKeyword = ref('')
const loading = ref(false)
const finished = ref(false)

// 模拟学习记录数据
const records = ref([
  { id: 1, courseId: 1, courseName: 'Vue.js从入门到精通', learningTime: 60, learningProgress: 50, date: '2023-01-01', cover: '/images/avatar1.jpg' },
  { id: 2, courseId: 2, courseName: 'React开发实战', learningTime: 90, learningProgress: 75, date: '2023-01-02', cover: '/images/avatar1.jpg' },
  { id: 3, courseId: 3, courseName: 'JavaScript高级编程', learningTime: 120, learningProgress: 100, date: '2023-01-03', cover: '/images/avatar1.jpg' }
])

// 过滤学习记录
const filteredRecords = computed(() => {
  if (searchKeyword.value) {
    return records.value.filter(record => record.courseName.includes(searchKeyword.value))
  }
  return records.value
})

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

const navigateToCourse = (courseId) => {
  router.push(`/employee/courses/${courseId}`)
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
.employee-learning-records {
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

/* 学习记录列表 */
.records-section {
  padding: 0 16px 20px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 12px;
  color: #333;
}

.records-list {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.card-item {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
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

.course-cover {
  border-radius: 8px;
}

.record-info {
  text-align: right;
}

.learning-progress {
  color: #667eea;
  font-weight: bold;
  margin-bottom: 4px;
}

.date {
  color: #666;
  font-size: 12px;
}
</style>
