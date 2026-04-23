<template>
  <div class="employee-exam-records">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="考试记录"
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
        placeholder="搜索考试名称"
        @search="handleSearch"
        @clear="handleClear"
        class="search-bar"
      />
    </div>

    <!-- 考试记录列表 -->
    <div class="records-section">
      <div class="section-title">考试记录</div>
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        class="records-list"
      >
        <div class="card-item" v-for="record in filteredRecords" :key="record.id">
          <van-cell
            :title="record.examName"
            :label="`成绩：${record.score}分`"
            is-link
            @click="navigateToExamDetail(record.id)"
            class="card-content"
          >
            <template #icon>
              <van-image
                width="60px"
                height="60px"
                :src="record.cover || '/images/avatar1.jpg'"
                fit="cover"
                class="exam-cover"
              />
            </template>
            <template #right-icon>
              <van-tag :type="getScoreType(record.score)">
                {{ getScoreText(record.score) }}
              </van-tag>
            </template>
            <template #extra>
              <div class="exam-info">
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

const router = useRouter()
const searchKeyword = ref('')
const loading = ref(false)
const finished = ref(false)

// 考试记录数据
const records = ref([
  { id: 1, examId: 1, examName: 'HTML基础考试', score: 85, date: '2023-01-01', cover: '/images/avatar1.jpg' },
  { id: 2, examId: 2, examName: 'CSS基础考试', score: 90, date: '2023-01-02', cover: '/images/avatar1.jpg' },
  { id: 3, examId: 3, examName: 'JavaScript基础考试', score: 75, date: '2023-01-03', cover: '/images/avatar1.jpg' }
])

// 过滤考试记录
const filteredRecords = computed(() => {
  if (searchKeyword.value) {
    return records.value.filter(record => record.examName.includes(searchKeyword.value))
  }
  return records.value
})

// 根据分数获取标签类型
const getScoreType = (score) => {
  if (score >= 90) return 'success'
  if (score >= 80) return 'primary'
  if (score >= 60) return 'warning'
  return 'danger'
}

// 根据分数获取文本
const getScoreText = (score) => {
  if (score >= 90) return '优秀'
  if (score >= 80) return '良好'
  if (score >= 60) return '及格'
  return '不及格'
}

const handleBack = () => {
  router.back()
}

const handleSearch = (value) => {
  console.log('搜索考试:', value)
}

const handleClear = () => {
  searchKeyword.value = ''
}

const navigateToExamDetail = (id) => {
  router.push(`/employee/exam-records/${id}`)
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
.employee-exam-records {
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

/* 考试记录列表 */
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

.exam-cover {
  border-radius: 8px;
}

.exam-info {
  text-align: right;
}

.date {
  color: #666;
  font-size: 12px;
}
</style>
