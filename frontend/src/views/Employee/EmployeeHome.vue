<template>
  <div class="employee-home">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="学习平台"
        background="transparent"
        fixed
        placeholder
      />
    </div>

    <!-- 顶部信息卡片 -->
    <div class="profile-section">
      <div class="profile-card">
        <div class="profile-info">
          <div class="avatar">
            <van-image
              round
              width="64px"
              height="64px"
              src="/images/avatar1.jpg"
              fit="cover"
            />
          </div>
          <div class="user-info">
            <div class="name">{{ employeeStore.currentEmployee?.name || '未知用户' }}</div>
          </div>
        </div>
        <div class="stats-info">
          <div class="stat-item">
            <div class="stat-value">{{ employeeStore.stats?.totalLearningTime || '0' }}h</div>
            <div class="stat-label">学习时长</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ employeeStore.stats?.totalPoints || '0' }}</div>
            <div class="stat-label">积分</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ employeeStore.stats?.currentLevel || '1' }}</div>
            <div class="stat-label">等级</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 当前任务/进行中课程 -->
    <div v-if="currentCourse" class="current-course-section">
      <div class="section-title">当前任务</div>
      <div class="current-course-card">
        <van-image
          :src="currentCourse.cover || '/images/avatar1.jpg'"
          width="100%"
          height="120px"
          fit="cover"
          class="course-cover"
        />
        <div class="course-info">
          <div class="course-title">{{ currentCourse.name }}</div>
          <div class="course-progress">
            <van-progress
              :percentage="currentCourse.learningProgress || 0"
              :stroke-width="6"
              color="#667eea"
            />
          </div>
          <div class="course-action">
            <van-button type="primary" block size="small">继续学习</van-button>
          </div>
        </div>
      </div>
    </div>

    <!-- 快捷入口 -->
    <div class="quick-entrance-section">
      <div class="section-title">快捷入口</div>
      <van-grid :column-num="4" border class="quick-grid">
        <van-grid-item icon="books-o" text="全部课程" to="/employee/courses" />
        <van-grid-item icon="exam-o" text="考试中心" to="/employee/exams" />
        <van-grid-item icon="certificate-o" text="我的证书" to="/employee/certificates" />
        <van-grid-item icon="calendar-o" text="学习计划" to="/employee/plan" />
      </van-grid>
    </div>

    <!-- 最新公告 -->
    <div class="notice-section">
      <van-notice-bar text="系统公告：本周将进行新员工入职培训，请大家按时参加。" left-icon="info-o" />
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useEmployeeStore } from '../../stores/employee'

const employeeStore = useEmployeeStore()

// 计算当前进行中的课程
const currentCourse = computed(() => {
  return employeeStore.employees.find(emp => emp.active)?.courses?.find(course => course.learningProgress > 0 && course.learningProgress < 100)
})

onMounted(() => {
  employeeStore.fetchEmployeeDetail(1) // 假设当前登录员工ID为1
  employeeStore.fetchEmployeeStats()
})
</script>

<style scoped>
.employee-home {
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

/* 顶部信息卡片 */
.profile-section {
  padding: 16px;
}

.profile-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  padding: 20px;
  color: #fff;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.profile-info {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.avatar {
  margin-right: 16px;
}

.user-info .name {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 4px;
}

.user-info .department {
  font-size: 14px;
  opacity: 0.8;
}

.stats-info {
  display: flex;
  justify-content: space-around;
}

.stat-item {
  text-align: center;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 12px;
  opacity: 0.8;
}

/* 当前任务/进行中课程 */
.current-course-section {
  padding: 0 16px 16px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 12px;
  color: #333;
}

.current-course-card {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.current-course-card:active {
  transform: scale(0.98);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.course-info {
  padding: 16px;
}

.course-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 12px;
  color: #333;
}

.course-progress {
  margin-bottom: 12px;
}

.course-action {
  margin-top: 12px;
}

/* 快捷入口 */
.quick-entrance-section {
  padding: 0 16px 16px;
}

.quick-grid {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

/* 最新公告 */
.notice-section {
  padding: 0 16px 20px;
}
</style>
