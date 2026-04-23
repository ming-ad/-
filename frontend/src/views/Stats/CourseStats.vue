<template>
  <div class="course-stats">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="课程统计"
        left-text="返回"
        left-arrow
        @click-left="handleBack"
        background="transparent"
        fixed
        placeholder
      />
    </div>

    <!-- 统计卡片 -->
    <div class="stats-section">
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
    </div>

    <!-- 难度分布 -->
    <div class="difficulty-section">
      <div class="card-item">
        <van-cell-group inset class="difficulty-stats">
          <van-cell title="难度分布" />
          <van-cell
            v-for="(count, difficulty) in difficultyCounts"
            :key="difficulty"
            :title="difficulty"
            :label="`${count}门`"
          />
        </van-cell-group>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCourseStore } from '../../stores/course'

const router = useRouter()
const courseStore = useCourseStore()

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
  background-color: #f8f9fa;
  padding-top: 44px; /* 为导航栏预留空间 */
  padding-bottom: 20px;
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

/* 统计卡片区域 */
.stats-section {
  padding: 16px;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

/* 白色圆角卡片布局 */
.stat-card {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: all 0.3s ease;
}

.stat-card:active {
  transform: scale(0.98);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

/* 难度分布区域 */
.difficulty-section {
  padding: 0 16px 20px;
}

.card-item {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.difficulty-stats {
  background-color: #fff;
  border-radius: 12px;
}
</style>