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